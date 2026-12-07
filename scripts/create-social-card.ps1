Add-Type -AssemblyName System.Drawing
$image = New-Object System.Drawing.Bitmap 1200,630
$graphics = [System.Drawing.Graphics]::FromImage($image)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#0b1010'))
$line = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#24332c')),1
for ($x=0; $x -lt 1200; $x+=40) { $graphics.DrawLine($line,$x,0,$x,630) }
for ($y=0; $y -lt 630; $y+=40) { $graphics.DrawLine($line,0,$y,1200,$y) }
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#edf2ec'))
$green = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#b7ed9a'))
$muted = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#a1afaa'))
$small = New-Object System.Drawing.Font 'Consolas',17
$title = New-Object System.Drawing.Font 'Arial',48,([System.Drawing.FontStyle]::Bold)
$subtitle = New-Object System.Drawing.Font 'Arial',23
$graphics.DrawString('PABLO VALENCIANO',$small,$green,70,65)
$graphics.DrawString('From complex data',$title,$white,65,185)
$graphics.DrawString('to useful intelligence.',$title,$green,65,265)
$graphics.DrawString('Applied AI, Data & Software Engineer',$subtitle,$muted,70,395)
$graphics.DrawLine($line,70,505,1130,505)
$graphics.DrawString('RAG & LLMs   /   PYTHON ETL   /   SQL & NEO4J',$small,$muted,70,540)
$destination = Join-Path $PSScriptRoot '../public/social-card.png'
$image.Save($destination,[System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose(); $image.Dispose(); $line.Dispose(); $white.Dispose(); $green.Dispose(); $muted.Dispose(); $small.Dispose(); $title.Dispose(); $subtitle.Dispose()
