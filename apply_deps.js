const fs=require('fs'),c=require('crypto');
const norm=t=>t.replace(/\r\n/g,'\n');
const cur=norm(fs.readFileSync('package.json','utf8'));
const NEW=Buffer.from('ewogICJuYW1lIjogImRwcC1hdGxhcyIsCiAgInZlcnNpb24iOiAiMS4wLjAiLAogICJwcml2YXRlIjogdHJ1ZSwKICAic2NyaXB0cyI6IHsKICAgICJkZXYiOiAibmV4dCBkZXYiLAogICAgImJ1aWxkIjogIm5leHQgYnVpbGQiLAogICAgInN0YXJ0IjogIm5leHQgc3RhcnQiLAogICAgImxpbnQiOiAibmV4dCBsaW50IiwKICAgICJ0eXBlLWNoZWNrIjogInRzYyAtLW5vRW1pdCIKICB9LAogICJkZXBlbmRlbmNpZXMiOiB7CiAgICAibmV4dCI6ICIxNC4yLjM1IiwKICAgICJyZWFjdCI6ICJeMTguMy4xIiwKICAgICJyZWFjdC1kb20iOiAiXjE4LjMuMSIKICB9LAogICJkZXZEZXBlbmRlbmNpZXMiOiB7CiAgICAidHlwZXNjcmlwdCI6ICJeNS41LjMiLAogICAgIkB0eXBlcy9ub2RlIjogIl4yMC4xNC4xMSIsCiAgICAiQHR5cGVzL3JlYWN0IjogIl4xOC4zLjMiLAogICAgIkB0eXBlcy9yZWFjdC1kb20iOiAiXjE4LjMuMCIsCiAgICAidGFpbHdpbmRjc3MiOiAiXjMuNC42IiwKICAgICJwb3N0Y3NzIjogIl44LjQuMzkiLAogICAgImF1dG9wcmVmaXhlciI6ICJeMTAuNC4xOSIsCiAgICAiZXNsaW50IjogIl44LjU3LjAiLAogICAgImVzbGludC1jb25maWctbmV4dCI6ICIxNC4yLjM1IgogIH0KfQo=','base64').toString('utf8');
if(cur===NEW){console.log('Already applied');process.exit(0);}
if(c.createHash('sha256').update(cur).digest('hex')!=='3024e623c4a940293f25cba165ada35088adedc150feed67fe653edc27ee01d1'){console.log('STOP: package.json is different from what this script expects. Do NOT push.');process.exit(1);}
fs.mkdirSync('_backup_redesign',{recursive:true});fs.writeFileSync('_backup_redesign/package.json.before_deps.txt',cur);
fs.writeFileSync('package.json',NEW);console.log('Done: package.json updated. Now run npm install, then npm run build.');
