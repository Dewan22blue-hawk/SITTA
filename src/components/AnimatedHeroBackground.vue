<template>
  <div class="absolute inset-0 w-full h-full overflow-hidden">
    <div class="shapes-container">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>
  </div>
</template>

<style scoped>
.shapes-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(45deg, var(--primary), var(--accent));
  opacity: 0.1;
  will-change: transform, opacity;
}

.shape-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 15%;
  animation: float 15s infinite ease-in-out alternate;
}

.shape-2 {
  width: 300px;
  height: 300px;
  top: 50%;
  left: 60%;
  animation: float 20s infinite ease-in-out alternate;
  animation-delay: -5s;
}

.shape-3 {
  width: 150px;
  height: 150px;
  top: 80%;
  left: 10%;
  animation: float 12s infinite ease-in-out alternate;
  animation-delay: -10s;
}

@keyframes float {
  0% {
    transform: translateY(0px) translateX(0px) scale(1);
    opacity: 0.1;
  }
  100% {
    transform: translateY(-50px) translateX(30px) scale(1.1);
    opacity: 0.15;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shape {
    animation: none;
    opacity: 0.05;
  }
  .shape-1 { transform: translateY(-20px) translateX(10px); }
  .shape-2 { transform: translateY(-30px) translateX(20px); }
  .shape-3 { transform: translateY(-10px) translateX(5px); }
}
</style>