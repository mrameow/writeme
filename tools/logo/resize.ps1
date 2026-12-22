# resize.ps1 <folder with wide-full.png and icon-full.png> <game folder>: trims, resizes, and makes check.png in the first folder
param($S, $O)
Add-Type -AssemblyName System.Drawing
function BB($f) { $b = New-Object Drawing.Bitmap $f; $x0 = 9999; $x1 = 0; $y0 = 9999; $y1 = 0; for ($y = 0; $y -lt $b.Height; $y += 3) { for ($x = 0; $x -lt $b.Width; $x += 3) { if ($b.GetPixel($x, $y).A -gt 8) { if ($x -lt $x0) { $x0 = $x }; if ($x -gt $x1) { $x1 = $x }; if ($y -lt $y0) { $y0 = $y }; if ($y -gt $y1) { $y1 = $y } } } }; $b.Dispose(); return @($x0, $y0, $x1, $y1) }
function Cut($f, $r, $w, $h, $out) { $i = [Drawing.Image]::FromFile($f); $b = New-Object Drawing.Bitmap $w, $h; $g = [Drawing.Graphics]::FromImage($b); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.DrawImage($i, (New-Object Drawing.Rectangle 0, 0, $w, $h), $r, 'Pixel'); $b.Save($out, [Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $b.Dispose(); $i.Dispose() }
$q = BB "$S\wide-full.png"; "logo box $q"; $w = $q[2] - $q[0] + 20; $h = $q[3] - $q[1] + 20; $lh = [int](1200 * $h / $w)
Cut "$S\wide-full.png" (New-Object Drawing.Rectangle ($q[0] - 10), ($q[1] - 10), $w, $h) 1200 $lh "$O\logo.png"
$q = BB "$S\icon-full.png"; "icon box $q"; $m = [math]::Max($q[2] - $q[0], $q[3] - $q[1]) + 24; $r = New-Object Drawing.Rectangle ([int](($q[0] + $q[2] - $m) / 2)), ([int](($q[1] + $q[3] - $m) / 2)), $m, $m
foreach ($z in 512, 192) { Cut "$S\icon-full.png" $r $z $z "$O\icon-$z.png" }
# check picture: brown and white halves, logo and icon in several sizes
$b = New-Object Drawing.Bitmap 1500, 1000; $g = [Drawing.Graphics]::FromImage($b); $g.InterpolationMode = 'HighQualityBicubic'; $g.Clear([Drawing.Color]::White)
$g.FillRectangle((New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(181, 131, 78))), 0, 0, 750, 1000)
$i = [Drawing.Image]::FromFile("$O\logo.png"); $j = [Drawing.Image]::FromFile("$O\icon-192.png"); $k = [Drawing.Image]::FromFile("$O\icon-512.png")
foreach ($x in 0, 750) { $g.DrawImage($i, $x + 25, 10, 700, [int](700 * $lh / 1200)); $g.DrawImage($k, $x + 20, 500, 480, 480); $g.DrawImage($j, $x + 520, 500, 192, 192); $g.DrawImage($j, $x + 520, 720, 96, 96); $g.DrawImage($j, $x + 640, 720, 48, 48) }
$b.Save("$S\check.png"); $c = New-Object Drawing.Bitmap "$O\logo.png"; $d = New-Object Drawing.Bitmap "$O\icon-512.png"
"logo $($i.Width)x$($i.Height)"; foreach ($p in $c, $d) { "corner alpha: " + (@($p.GetPixel(0, 0), $p.GetPixel($p.Width - 1, 0), $p.GetPixel(0, $p.Height - 1), $p.GetPixel($p.Width - 1, $p.Height - 1)) | ForEach-Object { $_.A }) }
