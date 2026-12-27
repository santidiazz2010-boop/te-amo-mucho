$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
public static class StickerBackground {
  public static int[] Remove(byte[] pixels, int width, int height, int red, int green, int blue, int tolerance) {
    int count = width * height;
    var visited = new bool[count];
    var queue = new Queue<int>();
    Action<int> visit = index => {
      if (visited[index]) return;
      visited[index] = true;
      int p = index * 4;
      int dr = pixels[p+2]-red, dg = pixels[p+1]-green, db = pixels[p]-blue;
      if (dr*dr+dg*dg+db*db > tolerance*tolerance) return;
      pixels[p+3] = 0;
      queue.Enqueue(index);
    };
    for (int x=0;x<width;x++) { visit(x); visit((height-1)*width+x); }
    for (int y=0;y<height;y++) { visit(y*width); visit(y*width+width-1); }
    while (queue.Count>0) {
      int n=queue.Dequeue(), x=n%width, y=n/width;
      if(x>0) visit(n-1);
      if(x<width-1) visit(n+1);
      if(y>0) visit(n-width);
      if(y<height-1) visit(n+width);
    }
    int left=width,top=height,right=0,bottom=0;
    for(int y=0;y<height;y++) for(int x=0;x<width;x++) {
      if(pixels[(y*width+x)*4+3]==0) continue;
      left=Math.Min(left,x); right=Math.Max(right,x);
      top=Math.Min(top,y); bottom=Math.Max(bottom,y);
    }
    return new int[]{Math.Max(0,left-6),Math.Max(0,top-6),Math.Min(width-1,right+6),Math.Min(height-1,bottom+6)};
  }
}
'@
function Convert-ToSticker([string]$source, [string]$destination) {
  $original = [System.Drawing.Bitmap]::new($source)
  $bitmap = [System.Drawing.Bitmap]::new($original.Width,$original.Height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $destinationRect = [System.Drawing.Rectangle]::new(0,0,$bitmap.Width,$bitmap.Height)
  $graphics.DrawImage($original,$destinationRect,0,0,$original.Width,$original.Height,[System.Drawing.GraphicsUnit]::Pixel)
  $graphics.Dispose()
  $original.Dispose()
  $background = $bitmap.GetPixel(0,0)
  $rect = [System.Drawing.Rectangle]::new(0,0,$bitmap.Width,$bitmap.Height)
  $bits = $bitmap.LockBits($rect,[System.Drawing.Imaging.ImageLockMode]::ReadWrite,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $pixels = [byte[]]::new($bits.Stride*$bitmap.Height)
  [System.Runtime.InteropServices.Marshal]::Copy($bits.Scan0,$pixels,0,$pixels.Length)
  $bounds = [StickerBackground]::Remove($pixels,$bitmap.Width,$bitmap.Height,$background.R,$background.G,$background.B,65)
  [System.Runtime.InteropServices.Marshal]::Copy($pixels,0,$bits.Scan0,$pixels.Length)
  $bitmap.UnlockBits($bits)
  $crop = [System.Drawing.Rectangle]::new($bounds[0],$bounds[1],($bounds[2]-$bounds[0]+1),($bounds[3]-$bounds[1]+1))
  $result = $bitmap.Clone($crop,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $result.Save($destination,[System.Drawing.Imaging.ImageFormat]::Png)
  $result.Dispose()
  $bitmap.Dispose()
}
Convert-ToSticker 'C:\Users\USUARIO\Downloads\0e9e3902dafc71fc8922dcef26f8a3fb.jpg' (Join-Path $PSScriptRoot 'kitty-love.png')
Convert-ToSticker 'C:\Users\USUARIO\Downloads\af8c043b6b7646658c905c729faf3b3f.jpg' (Join-Path $PSScriptRoot 'kitty-heart.png')
