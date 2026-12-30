// Figures the dot field can form. Each is drawn off screen, then sampled into points.
type G = CanvasRenderingContext2D;

const disc = (g: G, x: number, y: number, r: number) => {
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
};
const line = (g: G, d: string, w: number) => {
  g.lineWidth = w;
  g.stroke(new Path2D(d));
};

const draw = {
question:(g: G) =>{line(g,"M130 135C130 30 290 40 285 135C282 200 200 195 200 265",52);disc(g,200,345,30)},
brain:(g: G) =>{line(g,"M95 245C45 235 30 160 85 135C80 80 150 50 195 82C235 45 315 65 320 120C375 130 385 215 325 240C320 290 250 300 225 270C190 300 110 295 95 245Z",20);line(g,"M110 180C150 140 170 215 215 170M215 170C235 125 290 135 280 185M140 240C170 210 230 250 270 220M195 82C185 120 215 135 215 170",14);line(g,"M245 285C250 320 262 335 262 362",30)},
eye:(g: G) =>{line(g,"M25 200Q200 45 375 200Q200 355 25 200Z",18);g.lineWidth=26;g.beginPath();g.arc(200,200,62,0,7);g.stroke();disc(g,200,200,30)},
spiral:(g: G) =>{g.lineWidth=20;g.beginPath();for(let a=0;a<22;a+=.1){const r=8+a*7.6;g.lineTo(200+r*Math.cos(a),200+r*Math.sin(a))}g.stroke()},
network:(g: G) =>{const n: [number, number][] = [[200,200],[75,90],[330,75],[350,265],[215,350],[55,280]];g.lineWidth=8;g.beginPath();n.slice(1).forEach(([x,y],i)=>{const [a,b]=n[(i+1)%5+1];g.moveTo(200,200);g.lineTo(x,y);g.lineTo(a,b)});g.stroke();n.forEach(([x,y],i)=>disc(g,x,y,i?30:48))},
flask:(g: G) =>{line(g,"M160 45H240M175 50V160L85 320Q70 355 110 355H290Q330 355 315 320L225 160V50",18);line(g,"M125 275Q165 250 200 275T275 275",16);disc(g,175,315,14);disc(g,230,325,20)},
bulb:(g: G) =>{line(g,"M155 275C150 225 95 210 95 140C95 75 145 40 200 40S305 75 305 140C305 210 250 225 245 275Z",22);line(g,"M160 310H240M175 345H225",22);line(g,"M170 160L200 195L230 160M200 195V265",12)},
moon:(g: G) =>{g.beginPath();g.arc(195,205,150,0,7);g.fill();g.globalCompositeOperation="destination-out";disc(g,260,155,130);g.globalCompositeOperation="source-over";disc(g,300,110,14);disc(g,345,190,9);disc(g,255,60,8)},
heart:(g: G) =>{g.fill(new Path2D("M200 355C60 265 35 200 35 140C35 45 155 30 200 110C245 30 365 45 365 140C365 200 340 265 200 355Z"));g.globalCompositeOperation="destination-out";line(g,"M20 200H140L170 140L215 270L245 200H380",20)},
print:(g: G) =>{g.lineWidth=13;[30,65,100,135,170].forEach((r,i)=>{g.beginPath();g.arc(200,215,r,2.3+i*.12,7.6-i*.05);g.stroke()});disc(g,200,215,10)},
wave:(g: G) =>line(g,"M20 210H90L120 150L160 290L205 60L250 340L285 180L310 210H380",22),
knot:(g: G) =>line(g,"M60 220C60 60 300 60 260 210S70 330 140 180S370 110 340 260S150 350 180 230S260 150 215 130",18),
talk:(g: G) =>{line(g,"M40 75H245V210H130L75 260V210H40Z",20);line(g,"M275 150H360V290H325V340L270 290H170V245",20);[95,142,190].forEach(x=>disc(g,x,142,14))}};

export type ShapeName = keyof typeof draw;

const cache = new Map<ShapeName, [number, number][]>();

export function shapePoints(name: ShapeName) {
  const hit = cache.get(name);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 400;
  const g = canvas.getContext("2d", { willReadFrequently: true })!;
  g.strokeStyle = g.fillStyle = "#000";
  g.lineCap = g.lineJoin = "round";
  draw[name](g);
  const data = g.getImageData(0, 0, 400, 400).data;
  const points: [number, number][] = [];
  for (let y = 0; y < 400; y += 4)
    for (let x = 0; x < 400; x += 4)
      if (data[(y * 400 + x) * 4 + 3] > 128) points.push([x / 400 - 0.5, y / 400 - 0.5]);
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  cache.set(name, points);
  return points;
}
