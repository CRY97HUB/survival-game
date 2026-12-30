import * as THREE from "three";
const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c2a18);
const camera=new THREE.OrthographicCamera(-10,10,6,-6,.1,100);camera.position.set(10,10,10);camera.lookAt(0,0,0);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);document.body.appendChild(renderer.domElement);
const ground=new THREE.Mesh(new THREE.BoxGeometry(16,.4,16),new THREE.MeshLambertMaterial({color:0x2c4025}));scene.add(ground);
scene.add(new THREE.AmbientLight(0xffffff,.9));
const player=new THREE.Mesh(new THREE.CapsuleGeometry(.35,.8),new THREE.MeshLambertMaterial({color:0xd9b45b}));player.position.y=1;scene.add(player);
function loop(){requestAnimationFrame(loop);renderer.render(scene,camera)}loop();
// Fase siguiente: zonas, supervivencia y sets Básico→Errante
export const sets=["Básico","Carroñero","Cazador","Veterano","Blindado","Errante"];
export const estado={salud:100,hambre:80,sed:80,radiacion:10,balas:12,set:0};
