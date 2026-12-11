/* Cover: a fan of bright childhood memory cards, one grey adult card in front. */
window.COVER={
 lines:[["Time didn't","speed up."],['Where did','this year go?'],['Your years','got shorter.']],
 size:112, y:470, spot:[540,1150], light:[540,700],
 hero:c=>{const keys=['first sea','first bike','kite day','fireworks','ice cream','first snow','the pool'];
  keys.forEach((k,i)=>{const a=(i-3)*.2;cardImg(c,k,540+Math.sin(a)*440,1150-Math.cos(a)*150+150,330,a)});
  glow(c,540,1100,420,'rgba(255,190,120,A)',.18);cardImg(c,"commute",540,1250,400,-.04)}
};
