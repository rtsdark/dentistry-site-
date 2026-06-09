
// Simple 3D Dental Clinic Background
console.log("3D Clinic script loading...");
const canvas = document.getElementById('clinic-canvas');
if (!canvas) {
    console.error("Canvas element not found!");
}
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Dental Chair Base
const chairBaseGeo = new THREE.CylinderGeometry(1, 1, 0.5, 32);
const material = new THREE.MeshPhongMaterial({ color: 0x00bcd4 }); // Changed color to be more visible
const chairBase = new THREE.Mesh(chairBaseGeo, material);
chairBase.position.y = -1;
scene.add(chairBase);

// Dental Chair Seat
const seatGeo = new THREE.BoxGeometry(1.5, 0.5, 2);
const seat = new THREE.Mesh(seatGeo, material);
seat.position.y = -0.5;
scene.add(seat);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.position.set(5, 5, 5);
scene.add(spotLight);

camera.position.z = 5;

function animate() {
    requestAnimationFrame(animate);
    chairBase.rotation.y += 0.01;
    seat.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();
console.log("3D Clinic script running.");

window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});
