window.addEventListener('DOMContentLoaded', function() {
var doc=document,flower=doc.querySelector('.flower'),petalPartMarkup='<div class="box"><div class="shape"></div></div>',maxParts=20,maxPetals=6,partsFontStep=25/maxParts;createFlower();function createFlower(){var angle=360/maxPetals;for(var i=0;i<maxPetals;i++){var petal=createPetal(),currAngle=angle*i+'deg',transform='transform: rotateY('+currAngle+') rotateX(-30deg) translateZ(9vmin)';petal.setAttribute('style',transform);flower.appendChild(petal);}}function createPetal(){var box=createBox(null,0),petal=doc.createElement('div');petal.classList.add('petal');for(var i=1;i<=maxParts;i++){box=createBox(box,i);}petal.appendChild(box);return petal;}function createBox(box,pos){var fontSize=partsFontStep*(maxParts-pos)+'vmin',half=maxParts/2,bright='50';if(pos<half+1){fontSize=partsFontStep*pos+'vmin';}else{bright=10+40/half*(maxParts-pos);}var baseHue=320,hueVariation=30,saturation=70+(20*pos/maxParts),color='hsl('+(baseHue+(hueVariation*pos/maxParts))+', '+saturation+'%, '+bright+'%)',newShape=doc.createElement('div');newShape.classList.add('shape');var newBox=doc.createElement('div');newBox.classList.add('box');newBox.setAttribute('style','color: '+color+';font-size: '+fontSize);if(box)newBox.appendChild(box);newBox.appendChild(newShape);return newBox;}function drawGalaxy(){var canvas=document.getElementById('galaxy-canvas');if(!canvas)return;var ctx=canvas.getContext('2d');function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}resize();window.addEventListener('resize',resize);var stars=[],numStars=120;for(var i=0;i<numStars;i++){stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.5+0.5,dx:(Math.random()-0.5)*0.7,dy:(Math.random()-0.5)*0.7,alpha:Math.random()*0.5+0.5});}function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);for(var i=0;i<stars.length;i++){var s=stars[i];ctx.save();ctx.globalAlpha=s.alpha;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle='rgba(255,182,193,0.9)';ctx.shadowColor='#ffb6d5';ctx.shadowBlur=2;ctx.fill();ctx.restore();s.x+=s.dx;s.y+=s.dy;if(s.x<0||s.x>canvas.width)s.dx*=-1;if(s.y<0||s.y>canvas.height)s.dy*=-1;}requestAnimationFrame(animate);}animate();}document.addEventListener('DOMContentLoaded',drawGalaxy);
  var mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.style.display = '';
  // Efecto typing en el botón al inicio
  var startBtn = document.getElementById('start-btn');
  var btnText = 'Presioname';
  startBtn.textContent = '';
  startBtn.disabled = true;
  let iBtn = 0;
  
  function typeBtn() {
    if (iBtn < btnText.length) {
      startBtn.textContent += btnText.charAt(iBtn);
      iBtn++;
      setTimeout(typeBtn, 90);
    } else {
      startBtn.disabled = false;
    }
  }
  typeBtn();
  
  // Followers - Cambiar mensajes
  const messages = [
    'Hola ',
    '¡Te extraño mucho 💗' ,
    'Gracias por ser tu',
    '¡Eres la mejor!'
  ];
  
  var wrapper = document.querySelector('.wrapper');
  var msg = document.querySelector('.flower-message');
  
  // Centra el contenedor con JS
  var container = document.getElementById('start-btn-container');
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%,-50%)';
  container.style.zIndex = '100';

  startBtn.addEventListener('click', function() {
    // Detect mobile (screen width <= 600px)
    var isMobile = window.innerWidth <= 600;
    // Eliminado loader móvil
    container.style.display = 'none';
    wrapper.style.display = '';
    // Reproducir música
    var music = document.getElementById('bg-music');
    if (music) {
      music.currentTime = 0;
      var playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.catch(function(error) {
          alert('No se pudo reproducir la música. Verifica el archivo o permisos del navegador.');
        });
      }
    }
    // Mostrar el canvas de galaxia después de 2 segundos
    setTimeout(function() {
      var galaxyCanvas = document.getElementById('galaxy-canvas');
      galaxyCanvas.style.display = '';
      galaxyCanvas.width = window.innerWidth;
      galaxyCanvas.height = window.innerHeight;
      var ctx = galaxyCanvas.getContext('2d');
        var numDots = isMobile ? 3 : 60;
      var dots = [];
      var dotsToAdd = 0;
      var minDotSize = isMobile ? 0.5 : 0.7;
      var maxDotSize = isMobile ? 1.1 : 1.7;

      // Web Audio API para analizar el volumen
      var audio = document.getElementById('bg-music');
      var audioCtx, analyser, dataArray;
      if (window.AudioContext && audio) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
      }

      function addDot() {
        if (dotsToAdd < numDots) {
          let angle = Math.random() * 2 * Math.PI;
          let radius = Math.random() * (galaxyCanvas.width/2.2);
          let x = galaxyCanvas.width/2 + Math.cos(angle) * radius;
          let y = galaxyCanvas.height/2 + Math.sin(angle) * radius;
          let speed = 0.2 + Math.random() * 0.7;
          let dir = Math.random() * 2 * Math.PI;
          let dotSize = minDotSize + Math.random() * (maxDotSize - minDotSize);
          dots.push({x, y, r: dotSize, dx: Math.cos(dir)*speed, dy: Math.sin(dir)*speed, alpha: 0.5+Math.random()*0.5});
          dotsToAdd++;
          setTimeout(addDot, 10); // speed of appearance optimizada
        }
      }
      addDot();
      function animateGalaxy() {
        ctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
        let hue = 55; // amarillo
        let speedFactor = 1;
        if (analyser && dataArray) {
          analyser.getByteFrequencyData(dataArray);
          let avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          speedFactor = 0.7 + (avg / 255) * 2.5;
        }
        for (let dot of dots) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, 2*Math.PI);
          ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${dot.alpha})`;
          ctx.shadowColor = `hsla(${hue},80%,70%,0.5)`;
          ctx.shadowBlur = 1; // Menos blur para mejor rendimiento
          ctx.fill();
          dot.x += dot.dx * speedFactor;
          dot.y += dot.dy * speedFactor;
          if (dot.x < 0) dot.x = galaxyCanvas.width;
          if (dot.x > galaxyCanvas.width) dot.x = 0;
          if (dot.y < 0) dot.y = galaxyCanvas.height;
          if (dot.y > galaxyCanvas.height) dot.y = 0;
        }
        requestAnimationFrame(animateGalaxy);
      }
      setTimeout(function() {
        galaxyCanvas.style.opacity = '1';
      }, 50);
      animateGalaxy();
    }, 2000);

    // Agregar letras de la canción sincronizadas
    const lyrics = [
      { time: 4.52, text: "Climb up the H" },
      { time: 6.41, text: "Of the Hollywood sign, yeah" },
      { time: 8.66, text: "In these stolen moments" },
      { time: 11.66, text: "The world is mine (do it, do it)" },
      { time: 14.25, text: "There's nobody here" },
      { time: 16.52, text: "Just us together (shut up, shut up)" },
      { time: 18.68, text: "Keepin' me hot" },
      { time: 20.92, text: "Like July forever" },
      { time: 23.99, text: "'Cause we're the masters of our own fate" },
      { time: 29.13, text: "We're the captains of our own souls" },
      { time: 33.52, text: "There's no way for us to come away" },
      { time: 37.68, text: "'Cause boy we're gold, boy we're gold" },
      { time: 40.30, text: "And I was like..." },
      { time: 41.60, text: "Take off, take off" },
      { time: 44.61, text: "Take off all your clothes" },
      { time: 46.22, text: "Take off, take off" },
      { time: 49.23, text: "Take off all your clothes" },
      { time: 51.60, text: "Take off, take off" },
      { time: 54.40, text: "Take off all of your clothes" },
      { time: 59.06, text: "They say only the good die young" },
      { time: 64.36, text: "That just ain't right" },
      { time: 68.84, text: "'Cause we're having too much fun" },
      { time: 73.92, text: "Too much fun tonight, yeah" },
      { time: 79.28, text: "And a lust for life, and a lust for life" },
      { time: 82.22, text: "And a lust for life, and a lust for life" },
      { time: 84.03, text: "Keeps us alive, keeps us alive" },
      { time: 86.64, text: "Keeps us alive, keeps us alive" },
      { time: 88.54, text: "And a lust for life, and a lust for life" },
      { time: 91.21, text: "And a lust for life, and a lust for life" },
      { time: 93.66, text: "Keeps us alive, keeps us alive" },
      { time: 95.99, text: "Keeps us alive, keeps us alive" },
      { time: 99.63, text: "Then, we dance on the H" },
      { time: 102.66, text: "Of the Hollywood sign, yeah" },
      { time: 104.95, text: "'Til we run out of breath" },
      { time: 107.50, text: "Gotta dance 'til we die" },
      { time: 108.92, text: "(duwop, duwop)" },
      { time: 110.07, text: "My boyfriend's back" },
      { time: 111.98, text: "And he's cooler than ever" },
      { time: 113.75, text: "(shuwop, shuwop)" },
      { time: 115.06, text: "There's no more night" },
      { time: 117.10, text: "Blue skies forever" },
      { time: 120.17, text: "'Cause we're the masters of our own fate" },
      { time: 124.63, text: "We're the captains of our own souls" },
      { time: 129.71, text: "So there's no need for us to hesitate" },
      { time: 133.78, text: "We're all alone, let's take control" },
      { time: 136.55, text: "And I was like..." },
      { time: 137.32, text: "Take off, take off" },
      { time: 140.81, text: "Take off all your clothes" },
      { time: 142.46, text: "Take off, take off" },
      { time: 145.41, text: "Take off all your clothes" },
      { time: 147.17, text: "Take off, take off" },
      { time: 150.62, text: "Take off all of your clothes" },
      { time: 155.06, text: "They say only the good die young" },
      { time: 160.38, text: "That just ain't right" },
      { time: 165.10, text: "'Cause we're having too much fun" },
      { time: 169.87, text: "Too much fun tonight, yeah" },
      { time: 175.01, text: "And a lust for life, and a lust for life" },
      { time: 177.73, text: "And a lust for life, and a lust for life" },
      { time: 180.22, text: "Keeps us alive, keeps us alive" },
      { time: 182.11, text: "Keeps us alive, keeps us alive" },
      { time: 184.49, text: "And a lust for life, and a lust for life" },
      { time: 187.01, text: "And a lust for life, and a lust for life" },
      { time: 189.66, text: "Keeps us alive, keeps us alive" },
      { time: 191.86, text: "Keeps us alive, keeps us alive" },
      { time: 196.66, text: "My boyfriend's back" },
      { time: 198.95, text: "And he's cooler than ever" },
      { time: 201.19, text: "There's no more night" },
      { time: 203.43, text: "Blue skies forever" },
      { time: 205.93, text: "I told you twice" },
      { time: 208.13, text: "In our love letter" },
      { time: 210.89, text: "There's no stopping now" },
      { time: 212.94, text: "Green lights forever" },
      { time: 215.60, text: "And I was like..." },
      { time: 216.43, text: "Take off, take off" },
      { time: 219.43, text: "Take off all your clothes" },
      { time: 221.69, text: "Take off, take off" },
      { time: 224.58, text: "Take off all your clothes" },
      { time: 226.56, text: "Take off, take off" },
      { time: 229.89, text: "Take off all of your clothes" },
      { time: 235.23, text: "And a lust for life, and a lust for life" },
      { time: 238.27, text: "And a lust for life, and a lust for life" },
      { time: 240.36, text: "Keeps us alive, keeps us alive" },
      { time: 242.26, text: "Keeps us alive, keeps us alive" },
      { time: 244.94, text: "And a lust for life, and a lust for life" },
      { time: 247.46, text: "And a lust for life, and a lust for life" },
      { time: 249.84, text: "Keeps us alive, keeps us alive" },
      { time: 252.30, text: "Keeps us alive, keeps us alive" }
    ];
    const lyricsContainer = document.getElementById('lyrics-container');
    lyricsContainer.style.display = 'block';

    function updateLyrics() {
      const currentTime = music.currentTime;
      let currentLine = null;
      for (let i = 0; i < lyrics.length; i++) {
        if (currentTime >= lyrics[i].time) {
          currentLine = lyrics[i];
        } else {
          break;
        }
      }
      if (currentLine) {
        lyricsContainer.textContent = currentLine.text;
      } else {
        lyricsContainer.textContent = '';
      }
    }

    music.addEventListener('timeupdate', updateLyrics);
    music.addEventListener('ended', function() {
      lyricsContainer.style.opacity = '0';
    });

    if (isMobile) {
      // En móvil, mostrar loader hasta que todo esté listo
      msg.style.display = '';
      msg.style.opacity = 0;
      setTimeout(function() {
        msg.style.opacity = 1;
        let current = 0;
        function typeText(text, cb) {
          msg.textContent = '';
          let i = 0;
          function type() {
            if (i < text.length) {
              msg.textContent += text.charAt(i);
              i++;
              setTimeout(type, 90);
            } else if (cb) {
              setTimeout(cb, 1000);
            }
          }
          type();
        }
        function showNext() {
          if (current < messages.length) {
            typeText(messages[current], function() {
              current++;
              showNext();
            });
          } else {
            if (typeof animateHeart === 'function') animateHeart();
          }
        }
        showNext();
        function animateHeart() {
          var heartCenterX = galaxyCanvas.width / 2;
          var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
          var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
          var heartPositions = [];
          for (let i = 0; i < dots.length; i++) {
            let t = Math.PI * 2 * (i / dots.length);
            let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
            let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPositions.push({x, y});
          }
          let steps = 14;
          let step = 0;
          function moveDotsToHeart() {
            for (let i = 0; i < dots.length; i++) {
              let dot = dots[i];
              let target = heartPositions[i];
              dot.x += (target.x - dot.x) / (steps - step + 1);
              dot.y += (target.y - dot.y) / (steps - step + 1);
            }
            step++;
            if (step < steps) {
              requestAnimationFrame(moveDotsToHeart);
            }
          }
          moveDotsToHeart();
        }
        // Ocultar loader cuando todo esté listo
        if (mobileLoader) mobileLoader.style.display = 'none';
      }, 1200); // Espera antes de mostrar el texto y ocultar loader
    } else {
      // Desktop: mostrar flor y texto juntos
      msg.style.display = '';
      msg.style.opacity = 1;
      let current = 0;
      function typeText(text, cb) {
        msg.textContent = '';
        let i = 0;
        function type() {
          if (i < text.length) {
            msg.textContent += text.charAt(i);
            i++;
            setTimeout(type, 90);
          } else if (cb) {
            setTimeout(cb, 1000);
          }
        }
        type();
      }
      function showNext() {
        if (current < messages.length) {
          typeText(messages[current], function() {
            current++;
            showNext();
          });
        } else {
          if (typeof animateHeart === 'function') animateHeart();
        }
      }
      showNext();
      function animateHeart() {
        var heartCenterX = galaxyCanvas.width / 2;
        var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
        var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
        var heartPositions = [];
        for (let i = 0; i < dots.length; i++) {
          let t = Math.PI * 2 * (i / dots.length);
          let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
          let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          heartPositions.push({x, y});
        }
        let steps = 14;
        let step = 0;
        function moveDotsToHeart() {
          for (let i = 0; i < dots.length; i++) {
            let dot = dots[i];
            let target = heartPositions[i];
            dot.x += (target.x - dot.x) / (steps - step + 1);
            dot.y += (target.y - dot.y) / (steps - step + 1);
          }
          step++;
          if (step < steps) {
            requestAnimationFrame(moveDotsToHeart);
          }
        }
        moveDotsToHeart();
      }
    }
  });
});