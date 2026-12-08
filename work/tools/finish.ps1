$ErrorActionPreference='Stop'
$workspace=(Resolve-Path -LiteralPath '.').Path
$known='C:\Users\22351\Documents\Codex\2026-12-08\fourfold-01-fourfold-ride-the-line'
if($workspace -cne $known){throw $workspace}
$base=Join-Path $known 'work\review'
function Check-PathSafe($q){
 $logical=[IO.Path]::GetFullPath($q)
 if(!$logical.StartsWith($base+'\',[StringComparison]::OrdinalIgnoreCase)){throw $logical}
 $a=Get-Item -LiteralPath $logical -Force
 if($a.FullName -ine $logical){throw $logical}
 $here=$a
 while($here){
  if($here.Attributes -band [IO.FileAttributes]::ReparsePoint){throw "reparse $logical"}
  if($here.PSIsContainer){$here=$here.Parent}else{$here=$here.Directory}
 }
 return $a
}
function Read-Stable($q,$bytes){
 $item=Check-PathSafe $q
 if($item.PSIsContainer -or $item.Length -ne $bytes){throw "mismatch $q"}
 $stamp=$item.LastWriteTimeUtc.Ticks
 $stream=[IO.File]::Open($item.FullName,[IO.FileMode]::Open,[IO.FileAccess]::Read,[IO.FileShare]::None)
 try{if($stream.Length -ne $bytes){throw $q}}finally{$stream.Dispose()}
 $fresh=Get-Item -LiteralPath $q
 if($fresh.Length -ne $bytes -or $fresh.LastWriteTimeUtc.Ticks -ne $stamp){throw "changed $q"}
}
$tests=@{'codectest'=@(51193,12010);'codectest2'=@(34478,8642);'test3'=@(3633193,19732006);'test4'=@(781738,4771798);'test5'=@(1151900,6594606);'test6'=@(1606627,11013757)}
$temps=@{'audio-review.wav'=294478;'interrupted-FOURFOLD-1080p60.mp4'=16333707;'interrupted-FOURFOLD-2160p60.mp4'=87595812;'master-low-rate.mp4'=748751122}
$keep=@('FOURFOLD.html','FOURFOLD-2160p60.mp4','FOURFOLD-1080p60.mp4','FOURFOLD-Source.zip','FOURFOLD-Score.wav','FOURFOLD-Guide.txt')
$hashes=@{}
foreach($n in $keep){$hashes[$n]=(Get-FileHash -LiteralPath (Join-Path $known "outputs\$n")).Hash}
if((Get-FileHash -LiteralPath (Join-Path $known 'work\standalone.html')).Hash -ne $hashes['FOURFOLD.html']){throw 'delivery'}
$two=Get-Content -Raw -LiteralPath (Join-Path $base 'media-check.json')|ConvertFrom-Json
if($two.files.Length -ne 2 -or !$two.files[0].full_decode -or !$two.files[1].full_decode){throw 'decode'}
$probe=ffmpeg -loglevel error -i (Join-Path $base 'master-low-rate.mp4') -map 0:v -c:v copy -f hash -hash sha256 -
if($probe -ne 'SHA256=8568c4d2fb7a8ce1a0f2fcc21fce4ce43fb291827c7002c3458c485fd9f45b90'){throw 'check copy'}
foreach($n in $temps.Keys){Read-Stable (Join-Path $base $n) $temps[$n]}
function Validate-Test($n){
 $dir=Check-PathSafe (Join-Path $base $n)
 if(@(Get-ChildItem -LiteralPath $dir.FullName -Force).Count -ne 2){throw $n}
 Read-Stable (Join-Path $dir.FullName 'FOURFOLD-1080p60.mp4') $tests[$n][0]
 Read-Stable (Join-Path $dir.FullName 'FOURFOLD-2160p60.mp4') $tests[$n][1]
}
foreach($n in $tests.Keys){Validate-Test $n}
function Confirm-Extraction{
 $p=Check-PathSafe (Join-Path $base 'portable')
 $archive=[IO.Compression.ZipFile]::OpenRead((Join-Path $known 'outputs\FOURFOLD-Source.zip'))
 try{
 $num=0
 foreach($dirName in @('','src','tools','review','vendor')){
 $dir=if($dirName){Check-PathSafe (Join-Path $p.FullName $dirName)}else{$p}
 foreach($item in (Get-ChildItem -LiteralPath $dir.FullName -Force)){
 $verified=Check-PathSafe $item.FullName
 if($item.PSIsContainer){if($dirName -or $item.Name -notin @('src','tools','review','vendor')){throw $item};continue}
 $rel=[IO.Path]::GetRelativePath($p.FullName,$item.FullName).Replace('\','/')
 $entry=$archive.GetEntry($rel)
 if(!$entry){throw $rel}
 Read-Stable $item.FullName $entry.Length
 $s=$entry.Open()
 try{$h=(Get-FileHash -InputStream $s).Hash}finally{$s.Dispose()}
 if($h -ne (Get-FileHash -LiteralPath $verified.FullName).Hash){throw $rel}
 $num++
 }}
 if($num -ne $archive.Entries.Count){throw 'extraction count'}
 }finally{$archive.Dispose()}
}
Add-Type -AssemblyName Microsoft.VisualBasic
Confirm-Extraction
$act=[Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin
$ui=[Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs
foreach($n in $temps.Keys){
 $q=Join-Path $base $n
 Read-Stable $q $temps[$n]
 [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile($q,$ui,$act)
 if(Test-Path -LiteralPath $q){throw "recycle failed $n"}
}
foreach($n in $tests.Keys){
 Validate-Test $n
 $q=Join-Path $base $n
 [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($q,$ui,$act)
 if(Test-Path -LiteralPath $q){throw "recycle failed $n"}
}
Confirm-Extraction
[Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory((Join-Path $base 'portable'),$ui,$act)
foreach($n in $keep){if((Get-FileHash -LiteralPath (Join-Path $known "outputs\$n")).Hash -ne $hashes[$n]){throw $n}}
'Temporary proofs recycled. Delivery SHA256 unchanged.'
