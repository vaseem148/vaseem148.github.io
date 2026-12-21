/**
 * Runs in the head of every page before anything is painted: is it dark over Dubai right now? It is a short form of
 * `sunPosition`, because the page must not wait for a bundle. A test compares the two.
 */
export const FIRST_SKY = `(function(){
var r=Math.PI/180,n=Date.now()/864e5-10957.5,g=(357.529+.98560028*n)*r,
l=(280.459+.98564736*n+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=23.439*r,
d=Math.asin(Math.sin(e)*Math.sin(l)),a=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l)),
h=(280.46062+360.98564737*n+55.2708)*r-a,p=25.2048*r,
s=Math.asin(Math.sin(p)*Math.sin(d)+Math.cos(p)*Math.cos(d)*Math.cos(h))/r;
document.documentElement.dataset.sky=s<7?'night':'day';
document.documentElement.dataset.js='';
})()`;
