/* Cover config for "How noise-cancelling headphones cancel sound" (approved 30 Nov 2026, see reference_cover.jpg).
   Hero: the reel's 3D headphones (hp3d.js, loaded via <!--KIT3D-->). Signal: one white line, a wave on the left (noise)
   that goes dead flat after the first ear cup (silence). The science is shown without words. */
const LY=1185;
window.COVER={
 lines:[['Silence','is a sound.'],['How silence','is made.'],['They fight noise','with noise.']],
 size:116, y:500, spot:[600,1130], light:[180,300],
 signal:c=>{c.save();c.lineCap='round';c.lineJoin='round';
  const path=()=>{c.beginPath();for(let x=-20;x<=1100;x+=3){const damp=1-sm(cl((x-260)/170,0,1));const y=LY+Math.sin(x/30)*66*damp*(.6+.4*Math.sin(x/83+1));x===-20?c.moveTo(x,y):c.lineTo(x,y)}};
  c.globalCompositeOperation='lighter';c.filter='blur(9px)';c.strokeStyle='rgba(255,236,214,.35)';c.lineWidth=12;path();c.stroke();c.filter='none';c.globalCompositeOperation='source-over';
  c.strokeStyle='rgba(245,240,232,.95)';c.lineWidth=3.5;path();c.stroke();c.restore()},
 hero:c=>{if(!HP){t3init(1200,1200);buildHP()}HP.G.traverse(o=>{if(o.name&&o.name.startsWith('mic'))o.visible=false}); // hide the cyan mic dots: they read as cartoon eyes
  hp3d(c,600,1110,880,{yaw:.42,pitch:.16,t:0,key:[-4,6,8]})}
};
