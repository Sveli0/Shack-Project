import * as THREE from 'three';

import { OrbitControls } from
    'three/addons/controls/OrbitControls.js';

//Задача А01 - барака. Не е използван ИИ.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(3, 1, 5);

const light = new THREE.DirectionalLight(0xffffff, 0.5);
light.position.set(5, 10, 7);
scene.add(light);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
scene.add(ambientLight);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

var geometry = new THREE.BoxGeometry(7, 0.1, 7);
var material = new THREE.MeshStandardMaterial({color: 0xC0C0C0});
var obj = new THREE.Mesh(geometry, material);
obj.position.set(1, 0, 0);
scene.add(obj);

geometry = new THREE.BoxGeometry(3, 2, 0.1);  
material = new THREE.MeshStandardMaterial({color: 0xC19A6B});
obj = new THREE.Mesh(geometry, material);
obj.position.set(1, 1, -2);
scene.add(obj);

geometry = new THREE.BoxGeometry(1, 2, 0.1); 
obj = new THREE.Mesh(geometry, material);
obj.position.set(0, 1, 1);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(2, 1, 1);
scene.add(obj);

geometry = new THREE.BoxGeometry(1, 0.7, 0.1); 
obj = new THREE.Mesh(geometry, material);
obj.position.set(1, 1.65, 1);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.05, 0.1, 0.05); 
obj = new THREE.Mesh(geometry, material);
obj.position.set(1.25, 0.75, 1.05);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.1, 2, 3); 
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.45, 1, -0.5);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(-0.45, 1, -0.5);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.1, 2, 3.5); 
material = new THREE.MeshStandardMaterial({color: 0x473810});
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(2);
obj.position.set(0.1, 2.3, -0.5);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.rotateZ(-2);
obj.position.set(1.9, 2.3, -0.5);
scene.add(obj);

geometry = new THREE.BoxGeometry(1, 1.3, 0.1);
obj = new THREE.Mesh(geometry, material);
obj.position.set(1, 0.65, 1);
scene.add(obj);

geometry = new THREE.BoxGeometry(1.6, 1, 0.1);
material = new THREE.MeshStandardMaterial({color: 0xC19A6B});
obj = new THREE.Mesh(geometry, material);
obj.position.set(0.45, 1.9, -2);
obj.rotateZ(0.45);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(1.5, 1.9, -2);
obj.rotateZ(-0.45);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(1.5, 1.9, 1);
obj.rotateZ(-0.45);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(0.45, 1.9, 1);
obj.rotateZ(0.45);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.02, 0.5, 0.02);
material = new THREE.MeshStandardMaterial({color: 0x52595D});
obj = new THREE.Mesh(geometry, material);
obj.position.set(-0.2, 0.4, 1.1);
obj.rotateX(-0.2);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(0.2, 0.3, 1.1);
obj.rotateX(-0.2);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.2, 0.2, 0.02);
obj = new THREE.Mesh(geometry, material);
obj.position.set(-0.2, 0.1, 1.2);
obj.rotateX(-0.7);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.2, 0.03, 0.02);
obj = new THREE.Mesh(geometry, material);
obj.position.set(0.3, 0.1, 1.14);
obj.rotateX(-0.2);
obj.rotateZ(0.3);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(0.1, 0.1, 1.14);
obj.rotateX(-0.2);
obj.rotateZ(-0.3);
scene.add(obj);

//Задача А02 - Количка с плодове
geometry = new THREE.TorusGeometry(0.05, 0.03);
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.5, 0.13, 2.5);
scene.add(obj);

geometry = new THREE.CircleGeometry(0.05);
//Научих с ИИ, че за да виждам кръга от двете страни, трябва да добавя side: THREE.DoubleSide, понеже по подразбиране се вижда само погледнат отпред.
material = new THREE.MeshStandardMaterial({color: 0x7FFFD4, side: THREE.DoubleSide});
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.5, 0.13, 2.52);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(2.5, 0.13, 2.48);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.12);
obj = new THREE.Mesh(geometry, material);
obj.rotateX(1.6);
obj.position.set(2.5, 0.13, 2.5);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.2);
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(-0.9);
obj.position.set(2.58, 0.19, 2.55);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.2);
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(-0.9);
obj.position.set(2.58, 0.19, 2.45);
scene.add(obj);

geometry = new THREE.ConeGeometry(0.3, 0.15, 4, 1, true);
obj = new THREE.Mesh(geometry, material);
obj.rotateY(0.8);
obj.rotateZ(3.1);
obj.position.set(2.76, 0.26, 2.5);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.3);
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(0.88);
obj.position.set(2.78, 0.15, 2.55);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.3);
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(0.88);
obj.position.set(2.78, 0.15, 2.45);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.23);
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.9, 0.16, 2.55);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.23);
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.9, 0.16, 2.45);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.23);
obj = new THREE.Mesh(geometry, material);
obj.rotateY(-0.4);
obj.rotateZ(-1.2);
obj.position.set(3, 0.31, 2.59);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.23);
obj = new THREE.Mesh(geometry, material);
obj.rotateY(0.4);
obj.rotateZ(-1.2);
obj.position.set(3, 0.31, 2.41);
scene.add(obj);


function animate()
{
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

const controls = new OrbitControls(camera, renderer.domElement);
animate();