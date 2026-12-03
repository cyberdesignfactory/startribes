(ns viewer.game-loop)

(defn start-raf-loop!
  "Starts a requestAnimationFrame loop calling `(tick! dt)` every frame,
   where `dt` is elapsed time in seconds (clamped to 0.1s max so switching
   tabs doesn't cause huge position jumps).
   Returns a 0-arg stop function."
  [tick!]
  (let [running? (atom true)
        raf-id   (atom nil)
        last-ts  (atom nil)
        step     (fn step [ts]
                   (when @running?
                     (when-let [prev @last-ts]
                       ;; Convert ms to seconds & clamp dt to 100ms max
                       (let [dt (min 0.1 (/ (- ts prev) 1000.0))]
                         (tick! dt)))
                     (reset! last-ts ts)
                     (reset! raf-id (js/requestAnimationFrame step))))]
    (reset! raf-id (js/requestAnimationFrame step))
    (fn []
      (reset! running? false)
      (when-let [id @raf-id]
        (js/cancelAnimationFrame id)
        (reset! raf-id nil)))))
