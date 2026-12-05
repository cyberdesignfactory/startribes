(ns viewer.ship-scenes
  (:require [portfolio.reagent :refer-macros [defscene]]
            [reagent.core :as r]
            [viewer.keyboard :as kb]
            [viewer.game-loop :as loop]
            [components.pixi.universe :refer [pixi-universe]]
            ))

(defn game [world {:keys [thrust rudder]} dt]
  (-> world

      (update-in [:tribes :y :ships :y-1 :pos :y]
                 #(- % (* 10.0 thrust)))

      (update-in [:tribes :y :ships :y-1 :pos :x]
                 #(+ % (* 10.0 rudder)))

      #_(assoc-in [:universe :tribes :y :ships :y-1 :pos :x]
                (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :x])
                  (contains? held "ArrowLeft")  (- dist)
                  (contains? held "ArrowRight") (+ dist)))
      #_(assoc-in [:universe :tribes :y :ships :y-1 :pos :y]
                (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :y])
                  (contains? held "ArrowUp")    (- dist)
                  (contains? held "ArrowDown")  (+ dist)))

      )
  )

(let [speed 300.0 ;; pixels per second
      ;; game-state (r/atom {:x 100.0 :y 100.0 :fps 0})
      initial-game-state
      {:fps 0
       :universe
       (-> {}
           (assoc-in [:tribes :y]
                     {:colour 0xffaa33
                      :strategy :passive  ;; FOR NOW
                      :production {:primary :y
                                   :secondary-1 :ry
                                   :secondary-2 :yg
                                   :surplus-1 :r
                                   :surplus-2 :g}})
           (assoc-in [:tribes :y :ships :y-1]
                     {:pos {:x 0 :y 0}}))}

      game-state (r/atom initial-game-state)
      kb-ref     (atom nil)
      stop-loop! (atom nil)
      tick!
      (fn [dt]
        (let [held (some-> @kb-ref :held-keys deref)
              dist (* speed dt)]
          (swap!
           game-state
           (fn [{:keys [x y] :as state}]
             (let [controls

                   {:thrust
                    (cond-> 0.0
                      (contains? held "ArrowUp")
                      (+ 1.0)

                      (contains? held "ArrowDown")
                      (- 1.0)

                      )

                    :rudder
                    (cond-> 0.0
                      (contains? held "ArrowLeft")
                      (- 1.0)

                      (contains? held "ArrowRight")
                      (+ 1.0)

                      )}

                   ]
               (-> state
                   (assoc :fps (if (pos? dt) (Math/round (/ 1.0 dt)) 0))

                   (update :universe game controls dt)


                   #_(assoc-in [:universe :tribes :y :ships :y-1 :pos :x]
                               (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :x])
                                 (contains? held "ArrowLeft")  (- dist)
                                 (contains? held "ArrowRight") (+ dist)))
                   #_(assoc-in [:universe :tribes :y :ships :y-1 :pos :y]
                               (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :y])
                                 (contains? held "ArrowUp")    (- dist)
                                 (contains? held "ArrowDown")  (+ dist)))


                   ))))))]

  (defscene ship-movement
    :params game-state
    :on-mount (fn [_]
                (when-let [stop @stop-loop!] (stop))
                (when-let [{:keys [dispose!]} @kb-ref] (dispose!))
                ;; (reset! game-state {:x 100.0 :y 100.0 :fps 0})
                (reset! game-state initial-game-state)
                (reset! kb-ref (kb/create-held-keys))
                (reset! stop-loop! (loop/start-raf-loop! tick!)))
    :on-unmount (fn [_]
                  (when-let [stop @stop-loop!]
                    (stop)
                    (reset! stop-loop! nil))
                  (when-let [{:keys [dispose!]} @kb-ref]
                    (dispose!)
                    (reset! kb-ref nil)))
    [state]
    (let [{:keys [x y fps]} @state]
      [pixi-universe {:universe (:universe @game-state)}])))
