import os
import re

html_path = 'd:\\python\\portfolio\\ai-city-os.html'
js_path = 'd:\\python\\portfolio\\features.js'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

with open(js_path, 'r', encoding='utf-8') as f:
    js = f.read()

# 1. Add Robot to Three.js and link to scroll
new_js_code = """

// --- ELECTRIFIED ROBO ---
let roboGroup;
function createRobo() {
  if (!scene) return;
  roboGroup = new THREE.Group();
  
  // Head
  const headGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
  const mat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2, emissive: 0x00FF9D, emissiveIntensity: 0.2 });
  const head = new THREE.Mesh(headGeo, mat);
  head.position.y = 1.5;
  roboGroup.add(head);
  
  // Eye
  const eyeGeo = new THREE.PlaneGeometry(0.6, 0.2);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00FF9D });
  const eye = new THREE.Mesh(eyeGeo, eyeMat);
  eye.position.set(0, 1.5, 0.41);
  roboGroup.add(eye);
  
  // Body
  const bodyGeo = new THREE.CylinderGeometry(0.6, 0.8, 1.5, 8);
  const body = new THREE.Mesh(bodyGeo, mat);
  body.position.y = 0;
  roboGroup.add(body);
  
  // Electricity Rings
  const ringGeo = new THREE.TorusGeometry(1.2, 0.05, 8, 24);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x00F5FF, transparent: true, opacity: 0.7 });
  roboGroup.ring1 = new THREE.Mesh(ringGeo, ringMat);
  roboGroup.ring2 = new THREE.Mesh(ringGeo, ringMat);
  roboGroup.ring1.rotation.x = Math.PI/2;
  roboGroup.ring2.rotation.x = Math.PI/2;
  roboGroup.add(roboGroup.ring1);
  roboGroup.add(roboGroup.ring2);
  
  roboGroup.position.set(-6, 0, 10); // initial position
  scene.add(roboGroup);
}

// Ensure robo is created after scene exists
setTimeout(createRobo, 3000);

// Animate robo on scroll
window.addEventListener('scroll', () => {
    if (!roboGroup) return;
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollPct = scrollY / maxScroll;
    
    // Move robo along Z and X axes based on scroll
    gsap.to(roboGroup.position, {
        z: 10 - scrollPct * 30,
        x: -6 + scrollPct * 12,
        y: Math.sin(scrollPct * Math.PI * 10) * 1.5 + 2,
        duration: 0.5,
        ease: "power1.out"
    });
    
    // Rotate head
    gsap.to(roboGroup.rotation, {
        y: scrollPct * Math.PI * 4,
        duration: 0.5
    });
});

// Update robo animation in loop
let roboTime = 0;
function animateRobo() {
    requestAnimationFrame(animateRobo);
    if(roboGroup) {
        roboTime += 0.05;
        roboGroup.ring1.position.y = Math.sin(roboTime) * 1.2;
        roboGroup.ring1.rotation.y = roboTime;
        roboGroup.ring2.position.y = Math.cos(roboTime) * 1.2;
        roboGroup.ring2.rotation.x = Math.PI/2 + Math.sin(roboTime*0.5)*0.2;
        
        // Flicker eye
        roboGroup.children[1].material.opacity = 0.5 + Math.random()*0.5;
    }
}
animateRobo();

// --- PROJECT TO 3D BUILDING ZOOM ---
// Override openBlueprint
window.openBlueprint = function(idx) {
    const b = blueprints[idx];
    
    // Find building corresponding to index
    if (buildings && buildings.length > idx) {
        const targetBuilding = buildings[idx];
        
        // Zoom camera to building
        const targetPos = new THREE.Vector3(
            targetBuilding.position.x,
            targetBuilding.position.y + 2,
            targetBuilding.position.z + 5
        );
        
        gsap.to(camera.position, {
            x: targetPos.x,
            y: targetPos.y,
            z: targetPos.z,
            duration: 1.5,
            ease: "power3.inOut"
        });
        
        gsap.to(camera.rotation, {
            x: 0,
            y: 0,
            z: 0,
            duration: 1.5,
            ease: "power3.inOut"
        });
    }

    // Populate data
    document.getElementById('bp-tag').textContent = `SYSTEM BLUEPRINT // ${b.num}`;
    document.getElementById('bp-title').textContent = b.title;
    document.getElementById('bp-cat').textContent = b.cat;
    document.getElementById('bp-desc').textContent = b.desc;
    document.getElementById('bp-stack').textContent = b.stack;
    document.getElementById('bp-github').href = b.github;
    document.getElementById('bp-metrics').innerHTML = b.metrics.map(m =>
        `<div class="bp-metric"><div class="bp-metric-val">${m.v}</div><div class="bp-metric-label">${m.l}</div></div>`
    ).join('');
    document.getElementById('bp-diagram').innerHTML = b.diagram;
    
    // Add cool transition to modal
    const overlay = document.getElementById('blueprint-overlay');
    overlay.style.opacity = '0';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    gsap.to(overlay, {
        opacity: 1,
        duration: 0.8,
        delay: 1.0, // wait for camera zoom
        ease: "power2.out"
    });
};

window.closeBlueprint = function() {
    const overlay = document.getElementById('blueprint-overlay');
    gsap.to(overlay, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
    
    // Reset camera (rough reset, assumes normal anim takes over)
    gsap.to(camera.position, {
        y: 12,
        z: 28,
        duration: 1.5,
        ease: "power3.inOut"
    });
};

window.closeBlueprintOverlay = function(e) {
    if (e.target === document.getElementById('blueprint-overlay')) window.closeBlueprint();
};

// --- AUTOTYPE ABOUT SECTION ---
const aboutTextEls = document.querySelectorAll('.about-content');
if (aboutTextEls.length > 0) {
    ScrollTrigger.create({
        trigger: '#about',
        start: 'top 70%',
        onEnter: () => {
            aboutTextEls.forEach(aboutTextEl => {
                if(!aboutTextEl.dataset.typed) {
                    aboutTextEl.dataset.typed = 'true';
                    const originalHTML = aboutTextEl.innerHTML;
                    const words = originalHTML.split(' ');
                    aboutTextEl.innerHTML = '';
                    words.forEach(w => {
                        const span = document.createElement('span');
                        span.innerHTML = w + ' ';
                        span.style.opacity = '0';
                        span.style.transition = 'opacity 0.1s ease';
                        aboutTextEl.appendChild(span);
                    });
                    
                    const spans = aboutTextEl.querySelectorAll('span');
                    let i = 0;
                    function typeWord() {
                        if (i < spans.length) {
                            spans[i].style.opacity = '1';
                            i++;
                            setTimeout(typeWord, 30);
                        }
                    }
                    typeWord();
                }
            });
        }
    });
}
"""

js = js + "\n" + new_js_code

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(js)

# Modify HTML CSS for new animations
css_additions = """
/* NEW ANIMATIONS INJECTED */

/* Skills Pop-up effect */
.skill-category {
    transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.6s, background 0.6s !important;
}
.skill-category:hover {
    transform: scale(1.05) translateY(-10px) !important;
    background: rgba(0,255,157,0.05) !important;
    box-shadow: 0 25px 50px rgba(0,255,157,0.2) !important;
    z-index: 10;
}

/* Experience New Effect */
.timeline-item {
    transition: transform 0.4s ease, background 0.4s ease, padding 0.4s ease;
    border-radius: 8px;
}
.timeline-item:hover {
    transform: translateX(15px);
    background: rgba(123,97,255,0.05);
    padding-left: 15px;
}
.timeline-dot {
    transition: transform 0.4s ease, box-shadow 0.4s ease;
}
.timeline-item:hover .timeline-dot {
    transform: scale(1.5);
    box-shadow: 0 0 20px var(--cyan);
}
.timeline-item:hover .timeline-dot.purple {
    box-shadow: 0 0 20px var(--purple);
}

/* Projects New Animation */
.project-card {
    transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
    transform-style: preserve-3d;
    perspective: 1000px;
}
.project-card:hover {
    transform: translateY(-15px) rotateX(5deg) rotateY(-5deg) scale(1.03) !important;
    box-shadow: -20px 30px 60px rgba(0,245,255,0.15), 0 0 20px rgba(123,97,255,0.2) inset !important;
    border-color: var(--cyan) !important;
}

/* Contact Animative Transition */
.contact-item {
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important;
    position: relative;
    overflow: hidden;
}
.contact-item::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(0,255,157,0.2), transparent);
    transition: left 0.5s ease;
}
.contact-item:hover::before {
    left: 100%;
}
.contact-item:hover {
    transform: translateX(10px) scale(1.02) !important;
    border-color: var(--cyan) !important;
    box-shadow: 0 10px 30px rgba(0,255,157,0.1) !important;
}

/* Git button working level */
.btn-ghost {
    position: relative;
    overflow: hidden;
}
.btn-ghost::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 0%; height: 2px;
    background: var(--cyan);
    transition: width 0.3s ease;
}
.btn-ghost:hover::after {
    width: 100%;
}

/* Ensure modal overlays have transition */
#blueprint-overlay {
    transition: opacity 0.5s ease;
}
"""

html = html.replace('</style>', css_additions + '\n</style>')

# Change onclick="openModal" to onclick="openBlueprint" in ai-city-os.html for project cards
html = re.sub(r'onclick="openModal\((\d+)\)"', r'onclick="openBlueprint(\\1)"', html)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)

print("Files updated successfully.")
