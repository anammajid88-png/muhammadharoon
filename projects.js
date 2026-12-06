// Portfolio projects. Paste a YouTube URL or 11-character ID into `youtube`; the video appears automatically.
// Optional: set `thumb` to a local image path. Set featured:true for the Featured section (4-6 slots).
const CATS=['Promotional Videos','NGO & Documentary Productions','Commercial Advertisements','Social Media Campaigns','Cinematic Editing','Creative Productions'];
const PROJECTS=Array.from({length:24},(_,i)=>({title:'Project '+(i+1),youtube:'',thumb:'',category:CATS[i%6],description:'Project video will be added here.',featured:i<4,order:i+1}));
