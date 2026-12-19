export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function viewportBounds(stage, width, height) {
  const centerX = stage.left + stage.width / 2;
  const centerY = stage.top + stage.height / 2;
  const grip = 24;
  return {
    left: grip - centerX,
    right: width - grip - centerX,
    top: grip - centerY,
    bottom: height - grip - centerY,
  };
}

// Integrate velocity in seconds, with friction and a soft rebound at the viewport edges.
export function coast(pose, velocity, bounds, dt) {
  const x = pose.x + velocity.x * dt;
  const y = pose.y + velocity.y * dt;
  const nextX = clamp(x, bounds.left, bounds.right);
  const nextY = clamp(y, bounds.top, bounds.bottom);
  return {
    pose: {
      ...pose,
      x: nextX,
      y: nextY,
      roll: clamp(pose.roll + velocity.roll * dt, -65, 65),
      pitch: clamp(pose.pitch + velocity.pitch * dt, 7, 67),
    },
    velocity: {
      x: velocity.x * Math.exp(-5.8 * dt) * (x === nextX ? 1 : -0.24),
      y: velocity.y * Math.exp(-5.8 * dt) * (y === nextY ? 1 : -0.24),
      roll: velocity.roll * Math.exp(-8 * dt),
      pitch: velocity.pitch * Math.exp(-8 * dt),
    },
  };
}

// A damped hinge absorbs energy as the leaf reaches either side of the binding.
export function swing(progress, velocity, target, dt) {
  const speed = velocity + ((target - progress) * 540 - velocity * 42) * dt;
  return { progress: progress + speed * dt, speed };
}
