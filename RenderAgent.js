class RenderAgent {
    constructor(containerId, gridSize) {
        this.gridSize = gridSize;
        this.container = document.getElementById(containerId);
        
        // Scene, Camera, Renderer
        this.scene = new THREE.Scene();
        
        this.textureLoader = new THREE.TextureLoader();
        this.bgTex = this.textureLoader.load(TEXTURE_BG);
        this.bgTex.colorSpace = THREE.SRGBColorSpace;
        this.scene.background = this.bgTex; // Используем текстуру космоса
        
        this.appleTex = this.textureLoader.load(TEXTURE_APPLE);
        this.appleTex.colorSpace = THREE.SRGBColorSpace;
        this.snakeTex = this.textureLoader.load(TEXTURE_SNAKE);
        this.snakeTex.colorSpace = THREE.SRGBColorSpace;
        
        const aspect = window.innerWidth / window.innerHeight;
        const d = 15;
        this.camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 1, 1000);
        
        // Изометрический вид
        this.camera.position.set(20, 20, 20);
        this.camera.lookAt(this.scene.position);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.container.appendChild(this.renderer.domElement);
        
        // Освещение
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(10, 20, 0);
        this.scene.add(dirLight);
        
        // Поле (Grid)
        const gridHelper = new THREE.GridHelper(gridSize + 1, gridSize + 1, 0x888888, 0x444444);
        gridHelper.position.y = -0.5;
        this.scene.add(gridHelper);
        
        // Подложка (пол игрового пространства)
        const floorGeo = new THREE.PlaneGeometry(gridSize + 1, gridSize + 1);
        const floorMat = new THREE.MeshStandardMaterial({ 
            color: 0x0a0f1d, // Темно-синий, почти черный
            roughness: 0.9,
            transparent: true,
            opacity: 0.9
        });
        const floorMesh = new THREE.Mesh(floorGeo, floorMat);
        floorMesh.rotation.x = -Math.PI / 2;
        floorMesh.position.y = -0.55; // Чуть ниже сетки
        this.scene.add(floorMesh);
        
        // Меши
        this.snakeMeshes = [];
        this.appleMesh = null;
        
        // Геометрия и материалы
        this.cubeGeo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
        this.headMat = new THREE.MeshStandardMaterial({ map: this.snakeTex, color: 0x4ade80, roughness: 0.2 });
        this.bodyMat = new THREE.MeshStandardMaterial({ map: this.snakeTex, color: 0x22c55e, roughness: 0.4 });
        
        this.sphereGeo = new THREE.SphereGeometry(0.5, 32, 32);
        this.appleMat = new THREE.MeshStandardMaterial({ map: this.appleTex, roughness: 0.3 });
        
        this.bananaGeo = new THREE.CapsuleGeometry(0.25, 0.5, 4, 8);
        this.bananaMat = new THREE.MeshStandardMaterial({ color: 0xffe135, roughness: 0.3 }); // Желтый
        
        // Обработка ресайза
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }
    
    onWindowResize() {
        const aspect = window.innerWidth / window.innerHeight;
        const d = 15;
        this.camera.left = -d * aspect;
        this.camera.right = d * aspect;
        this.camera.top = d;
        this.camera.bottom = -d;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    updateSnakeColor(hexColor) {
        this.headMat.color.setHex(hexColor);
        this.bodyMat.color.setHex(hexColor);
    }
    
    render(snakeBody, applePos, bananaPos) {
        // Очищаем старую змейку
        for (let mesh of this.snakeMeshes) {
            this.scene.remove(mesh);
        }
        this.snakeMeshes = [];
        
        // Рисуем змейку
        for (let i = 0; i < snakeBody.length; i++) {
            const segment = snakeBody[i];
            const mesh = new THREE.Mesh(this.cubeGeo, i === 0 ? this.headMat : this.bodyMat);
            // x -> x, y -> z в Three.js (ось Y смотрит вверх)
            mesh.position.set(segment.x, 0, segment.y);
            this.scene.add(mesh);
            this.snakeMeshes.push(mesh);
        }
        
        // Рисуем яблоко
        if (!this.appleMesh) {
            this.appleMesh = new THREE.Mesh(this.sphereGeo, this.appleMat);
            this.scene.add(this.appleMesh);
        }
        this.appleMesh.position.set(applePos.x, 0, applePos.y);
        
        // Рисуем банан
        if (!this.bananaMesh) {
            this.bananaMesh = new THREE.Mesh(this.bananaGeo, this.bananaMat);
            this.bananaMesh.rotation.z = Math.PI / 2; // Кладем на бок
            this.scene.add(this.bananaMesh);
        }
        if (bananaPos.x === -100) {
            this.bananaMesh.visible = false;
        } else {
            this.bananaMesh.visible = true;
            this.bananaMesh.position.set(bananaPos.x, 0, bananaPos.y);
        }
        
        // Рендер кадра
        this.renderer.render(this.scene, this.camera);
    }
    
    clearScene() {
        for (let mesh of this.snakeMeshes) {
            this.scene.remove(mesh);
        }
        this.snakeMeshes = [];
        if (this.appleMesh) {
            this.scene.remove(this.appleMesh);
            this.appleMesh = null;
        }
        this.renderer.render(this.scene, this.camera);
    }
}
