import * as THREE from 'three';
//import { CSG } from 'csg/CSG.js';
import {CSG} from 'https://cdn.jsdelivr.net/gh/looeee/threejs-csg@main/src/CSG/CSG.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

// Задача А01 - барака. Не е използван ИИ.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(10, 3, 6);

const light = new THREE.DirectionalLight(0xffffff, 0.1);
light.position.set(5, 10, 7);
scene.add(light);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

var geometry = new THREE.BoxGeometry(30, 0.1, 30);
var material = new THREE.MeshStandardMaterial({color: 0xC0C0C0});
var obj = new THREE.Mesh(geometry, material);
obj.position.set(5, 0, -2);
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

// Задача А02 - Количка с плодове. Използван е ИИ.
geometry = new THREE.TorusGeometry(0.05, 0.03);
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.5, 0.13, 2.5);
scene.add(obj);

geometry = new THREE.CircleGeometry(0.05);
// Научих с ИИ, че за да виждам кръга от двете страни, трябва да добавя
// side: THREE.DoubleSide, понеже по подразбиране се вижда само
// погледнат отпред.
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

obj = new THREE.Mesh(geometry, material);
obj.rotateZ(0.88);
obj.position.set(2.78, 0.15, 2.45);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.01, 0.23);
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.9, 0.16, 2.55);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(2.9, 0.16, 2.45);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.rotateY(-0.4);
obj.rotateZ(-1.2);
obj.position.set(3, 0.31, 2.59);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.rotateY(0.4);
obj.rotateZ(-1.2);
obj.position.set(3, 0.31, 2.41);
scene.add(obj);

geometry = new THREE.SphereGeometry(0.03);
material = new THREE.MeshStandardMaterial({color: 0xFF0000});
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.76, 0.22, 2.49);
scene.add(obj);

geometry = new THREE.CapsuleGeometry(0.002, 0.03);
material = new THREE.MeshStandardMaterial({color: 0xA52A2A});
obj = new THREE.Mesh(geometry, material);
obj.position.set(2.76, 0.25, 2.49);
scene.add(obj);

var banana = new THREE.Group();
scene.add(banana);
geometry = new THREE.ConeGeometry(0.04, 0.08, 5, 1);
material = new THREE.MeshStandardMaterial({color: 0xFFFF00});
var topPart = new THREE.Mesh(geometry, material);
topPart.position.set(2, 1, 2);
banana.add(topPart);
geometry = new THREE.ConeGeometry(0.04, 0.16, 5, 1);
material = new THREE.MeshStandardMaterial({color: 0xFFFF00});
var bottomPart = new THREE.Mesh(geometry, material);
bottomPart.position.set(2, 0.88, 2);
bottomPart.rotateZ(3.15);
banana.add(bottomPart);
geometry = new THREE.CapsuleGeometry(0.003, 0.03);
material = new THREE.MeshStandardMaterial({color: 0xA52A2A});
var drujka = new THREE.Mesh(geometry, material);
drujka.position.set(1.995, 1.05, 2);
drujka.rotateZ(0.3);
banana.add(drujka);
banana.rotateZ(-0.7);
banana.position.set(0.72, 0.87, 0.52);
scene.add(banana);

// Задача А03 - Плевня и лампи.
// Използван е ИИ за характеристиките на сферата на лампата.
geometry = new THREE.BoxGeometry(0.1, 2.5, 5);
obj = new THREE.Mesh(geometry, material);
obj.position.set(5, 1.3, -3);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(10, 1.3, -3);
scene.add(obj);

geometry = new THREE.BoxGeometry(5, 2.5, 0.1);
obj = new THREE.Mesh(geometry, material);
obj.position.set(7.5, 1.3, -5.45);
scene.add(obj);

geometry = new THREE.BoxGeometry(1, 2.5, 0.1);
obj = new THREE.Mesh(geometry, material);
obj.position.set(5.5, 1.3, -0.55);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(9.5, 1.3, -0.55);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.1, 2.5, 0.1);
material = new THREE.MeshStandardMaterial({color: 0x3F000F});
obj = new THREE.Mesh(geometry, material);
obj.position.set(6.05, 1.3, -0.55);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(8.95, 1.3, -0.55);
scene.add(obj);

geometry = new THREE.BoxGeometry(0.2, 2.5, 0.1);
obj = new THREE.Mesh(geometry, material);
obj.position.set(7.5, 1.3, -0.55);
scene.add(obj);

geometry = new THREE.BoxGeometry(3, 0.1, 0.1);
obj = new THREE.Mesh(geometry, material);
obj.position.set(7.5, 2.5, -0.55);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(7.5, 0.1, -0.55);
scene.add(obj);

geometry = new THREE.BoxGeometry(1.3, 2.3, 0.1);
material = new THREE.MeshStandardMaterial({color: 0xA52A2A});
obj = new THREE.Mesh(geometry, material);
obj.position.set(6.75, 1.3, -0.55);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.position.set(8.25, 1.3, -0.55);
scene.add(obj);

geometry = new THREE.BoxGeometry(5.1, 0.1, 5);
obj = new THREE.Mesh(geometry, material);
obj.position.set(7.5, 2.6, -3);
scene.add(obj);

geometry = new THREE.BoxGeometry(3, 3, 5);
var outer = new THREE.Mesh(geometry);

geometry = new THREE.BoxGeometry(2.5, 3, 4.5);
var inner = new THREE.Mesh(geometry);

geometry = new THREE.BoxGeometry(1, 1, 0.5);
var windowHole = new THREE.Mesh(geometry);
windowHole.position.set(0.1,-0.5,2.3);

geometry = new THREE.BoxGeometry(2, 4, 6); 
var leftRoof = new THREE.Mesh(geometry);
leftRoof.rotateZ(2);
leftRoof.position.set(-2.1, 1.4, 0);

var rightRoof = new THREE.Mesh(geometry);
rightRoof.rotateZ(-2);
rightRoof.position.set(2.2, 1.4, 0);

var csg = new CSG();
csg.subtract([outer, inner, windowHole, leftRoof, rightRoof]);
var secondFloor = csg.toMesh();
secondFloor.material = material;
secondFloor.position.set(7.4, 4.15, -3);
scene.add(secondFloor);

geometry = new THREE.BoxGeometry(0.2, 3, 6);
material = new THREE.MeshStandardMaterial({color: 0x3F000F});
obj = new THREE.Mesh(geometry, material);
obj.rotateZ(2);
obj.position.set(6.1, 4.8, -3);
scene.add(obj);

obj = new THREE.Mesh(geometry, material);
obj.rotateZ(-2);
obj.position.set(8.7, 4.8, -3);
scene.add(obj);

geometry = new THREE.BoxGeometry(1, 1, 0.25);
var windowFrameOuter = new THREE.Mesh(geometry, material);

geometry = new THREE.BoxGeometry(0.8, 0.8, 0.25);
var windowGlass = new THREE.Mesh(geometry, material);

csg = new CSG();
csg.subtract([windowFrameOuter, windowGlass]);
var windowFrame = csg.toMesh();
scene.add(windowFrame);
windowFrame.position.set(7.5, 3.65, -0.62);

windowGlass.material = new THREE.MeshStandardMaterial({color: 0xffffff, transparent: true, opacity: 0.3, transmission: 0.9});
windowGlass.position.set(7.5, 3.65, -0.62);
scene.add(windowGlass);

var lamp = new THREE.Group();
material = new THREE.MeshStandardMaterial({color: 0x34282C});
var foundation = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.1, 16), material);
var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9), material);
var sphere = new THREE.Mesh(new THREE.SphereGeometry(0.13));
var holdPole = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 16, 100, 3.2), material);
var upperHold = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1), material);
// ИИ ми помогна с характеристиките на материала за сферата, за да изглежда светлината от лампата по-реалистично.
sphere.material = new THREE.MeshStandardMaterial({color: 0xfff5e6,emissive: 0xffaa00,emissiveIntensity: 1, transparent:true, opacity: 0.3, transmission: 9});
foundation.position.set(0, 0.1);
pole.position.set(0, 0.55);
sphere.position.set(0, 1.13);
holdPole.position.set(0, 1.13);
holdPole.rotateZ(1.5);
upperHold.position.set(0, 1.3);
const lampLight = new THREE.PointLight(0xffffff, 3);
lampLight.position.set(0, 1.15,);
lamp.add(foundation, pole, sphere, holdPole, upperHold, lampLight);
scene.add(lamp);
lamp.position.set(5.5, 0);
lamp.rotateY(-1.5);
lamp = lamp.clone();
scene.add(lamp);
lamp.position.set(9.5, 0)

// Задача А04
// Използван е ИИ за да обърна едната страна на портата огледално.
material = new THREE.MeshStandardMaterial({color: 0x6F4E37});

var bench = new THREE.Group();
var benchLeg = (new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), material));
bench.add(benchLeg);
benchLeg = benchLeg.clone();
benchLeg.position.set(0, 0, -1);
bench.add(benchLeg);
var benchPlank = (new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 1), material));
benchPlank.position.set(0, 0, -0.5);
bench.add(benchPlank);
var benchRest = (new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 1), material));
benchRest.position.set(-0.09, 0.1, -0.5);
bench.add(benchRest);
scene.add(bench);
bench.position.set(2.7, 0.15, 0.7);

var plank = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1, 0.2), material);

var holeOne = new THREE.Mesh(new THREE.BoxGeometry());
holeOne.position.set(0, 1, -0.2);
holeOne.rotateX(Math.PI / 4);

var holeTwo = new THREE.Mesh(new THREE.BoxGeometry());
holeTwo.position.set(0, 1, 0.2);
holeTwo.rotateX(-Math.PI / 4);

csg = new CSG();
csg.subtract([plank, holeOne, holeTwo]);
var cutPlank = csg.toMesh();
var cutPlankRotated = cutPlank.clone();
cutPlankRotated.rotateY(Math.PI / 2);

// Знам, че функцията не е добра, но ми свърши работа
function buildFence(startX, endX, startZ, endZ)
{
    let distance = 0.4;
    if(startX == endX)
    {
        for(let position = startZ; position <= endZ; position += distance)
        {
            obj = cutPlank.clone();
            scene.add(obj);
            obj.position.set(startX, 0.5, position);
        }
        obj = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, endZ - startZ - 0.2), material);
        scene.add(obj);
        obj.position.set(startX, 0.7, (startZ + endZ) / 2 - 0.2);

        obj = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, endZ - startZ - 0.2), material);
        scene.add(obj);
        obj.position.set(startX, 0.3, (startZ + endZ) / 2 - 0.2);
    }
    else if(startZ == endZ)
    {
        for(let position = startX; position <= endX; position += distance)
        {
            obj = cutPlankRotated.clone();
            scene.add(obj);
            obj.position.set(position, 0.5, startZ);
        }
        obj = new THREE.Mesh(new THREE.BoxGeometry(endX - startX, 0.1, 0.05), material);
        scene.add(obj);
        obj.position.set((startX + endX) / 2, 0.7, startZ);

        obj = new THREE.Mesh(new THREE.BoxGeometry(endX - startX, 0.1, 0.05), material);
        scene.add(obj);
        obj.position.set((startX + endX) / 2, 0.3, startZ);
    }
}

buildFence(-3, -3, -8, 8);
buildFence(-2.9, 4, 7.7, 7.7);
buildFence(6, 13, 7.7, 7.7);
buildFence(12.9, 12.9, -8, 8);
buildFence(-2.9, 13, -8.1, -8.1);

var yardGate = new THREE.Group();

obj = new THREE.Mesh(new THREE.BoxGeometry(1, 1.5, 0.1), material);
yardGate.add(obj);

obj = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.03), new THREE.MeshStandardMaterial({color: 0xC19A6B}));
obj.rotateY(Math.PI / 2);
obj.position.set(-0.2, 0, -0.01);
yardGate.add(obj);

obj = obj.clone();
obj.position.set(0.4, 0, -0.01)
yardGate.add(obj);

obj = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7), new THREE.MeshStandardMaterial({color: 0xC19A6B}));
obj.rotateZ(Math.PI / 2);
obj.position.set(0.1, 0, 0.12);
yardGate.add(obj);

obj = obj.clone();
obj.position.set(0.1, 0, -0.13)
yardGate.add(obj);

var yardGateTwo = yardGate.clone();
scene.add(yardGateTwo);
yardGateTwo.scale.x = -1;
yardGateTwo.rotateY(-Math.PI / 2);
yardGateTwo.position.set(5.85, 0.75, 7.23);

scene.add(yardGate);
yardGate.rotateY(Math.PI / 5);
yardGate.position.set(4.38, 0.75, 7.38);

var fountain = new THREE.Group();

material = new THREE.MeshStandardMaterial({color: 0xB5ADA0});

var fountainBase = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.4), material);
fountainBase.position.set(0, 0.05, 0);
fountain.add(fountainBase);

var frontWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.06), material);
frontWall.position.set(0, 0.15, 0.17);
fountain.add(frontWall);

var sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.32), material);
sideWall.position.set(-0.27, 0.15, 0);
fountain.add(sideWall);

sideWall = sideWall.clone();
sideWall.position.set(0.27, 0.15, 0);
fountain.add(sideWall);

var backWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.75, 0.08), material);
backWall.position.set(0, 0.4, -0.18);
fountain.add(backWall);

var fountainTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07), material);
fountainTop.rotateX(Math.PI / 2);
fountainTop.position.set(0, 0.77, -0.18);
fountain.add(fountainTop);

material = new THREE.MeshStandardMaterial({color: 0x52595D});

var tap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1), material);
tap.rotateX(Math.PI / 2);
tap.position.set(0, 0.7, -0.1);
fountain.add(tap);

var tapTwo = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05), material);
tapTwo.position.set(0, 0.68, -0.05);
fountain.add(tapTwo);

var tapHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.01, 0.01), material);
tapHandle.position.set(0, 0.72, -0.08);
fountain.add(tapHandle);

material = new THREE.MeshStandardMaterial({color: 0x87CEEB, transparent: true, opacity: 0.6});

var water = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.01, 0.3), material);
water.position.set(0, 0.13, 0);
fountain.add(water);

scene.add(fountain);
fountain.rotateY(Math.PI / 2);
fountain.position.set(2.73, 0, -1.4);

var tree = new THREE.Group();

material = new THREE.MeshStandardMaterial({color: 0x654321});

var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 1.2), material);
trunk.position.set(0, 0.65, 0);
tree.add(trunk);

material = new THREE.MeshStandardMaterial({color: 0x228B22});

var leaves = new THREE.Mesh(new THREE.SphereGeometry(0.5), material);
leaves.position.set(0, 1.5, 0);
tree.add(leaves);

var leftLeaves = new THREE.Mesh(new THREE.SphereGeometry(0.35), material);
leftLeaves.position.set(-0.3, 1.3, 0);
tree.add(leftLeaves);

var rightLeaves = new THREE.Mesh(new THREE.SphereGeometry(0.4), material);
rightLeaves.position.set(0.3, 1.4, 0);
tree.add(rightLeaves);

scene.add(tree);
tree.position.set(-1.5, 0, 4);

var treeTwo = new THREE.Group();

material = new THREE.MeshStandardMaterial({color: 0x654321});

var trunkTwo = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.5), material);
trunkTwo.position.set(0, 0.8, 0);
treeTwo.add(trunkTwo);

material = new THREE.MeshStandardMaterial({color: 0x3D7A28});

var leavesTwo = new THREE.Mesh(new THREE.SphereGeometry(0.45), material);
leavesTwo.position.set(0, 1.9, 0);
treeTwo.add(leavesTwo);

var leftLeavesTwo = new THREE.Mesh(new THREE.SphereGeometry(0.4), material);
leftLeavesTwo.position.set(-0.2, 1.6, 0.1);
treeTwo.add(leftLeavesTwo);

var rightLeavesTwo = new THREE.Mesh(new THREE.SphereGeometry(0.3), material);
rightLeavesTwo.position.set(0.3, 1.75, -0.1);
treeTwo.add(rightLeavesTwo);

scene.add(treeTwo);
treeTwo.position.set(11.5, 0, 4);

function animate()
{
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

const controls = new OrbitControls(camera, renderer.domElement);
animate();