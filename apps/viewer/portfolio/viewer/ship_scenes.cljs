(ns viewer.ship-scenes
  (:require [portfolio.reagent :refer-macros [defscene]]
            [reagent.core :as r]
            [viewer.keyboard :as kb]
            [viewer.game-loop :as loop]
            [components.pixi.universe :refer [pixi-universe]]
            ))

(let [speed      300.0 ;; pixels per second
      ;; game-state (r/atom {:x 100.0 :y 100.0 :fps 0})
      game-state (r/atom {:fps 0
                          :universe (-> {}
                                        (assoc-in [:tribes :y]

                                                  {:colour 0xffaa33
                                                   :strategy :passive  ;; FOR NOW
                                                   :production {:primary :y
                                                                :secondary-1 :ry
                                                                :secondary-2 :yg
                                                                :surplus-1 :r
                                                                :surplus-2 :g}})
                                        (assoc-in [:tribes :y :ships :y-1]
                                                  {
                                                   :pos
                                                   {
                                                    :x 0
                                                    :y 0
                                                    }})
                                        )})
      kb-ref     (atom nil)
      stop-loop! (atom nil)
      tick!      (fn [dt]
                   (let [held (some-> @kb-ref :held-keys deref)
                         dist (* speed dt)]
                     (swap! game-state
                            (fn [{:keys [x y] :as state}]
                              (-> state
                                  (assoc :fps (if (pos? dt) (Math/round (/ 1.0 dt)) 0))
                                  (assoc-in [:universe :tribes :y :ships :y-1 :pos :x]
                                            (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :x])
                                              (contains? held "ArrowLeft")  (- dist)
                                              (contains? held "ArrowRight") (+ dist)))
                                  (assoc-in [:universe :tribes :y :ships :y-1 :pos :y]
                                            (cond-> (get-in state [:universe :tribes :y :ships :y-1 :pos :y])
                                              (contains? held "ArrowUp")    (- dist)
                                              (contains? held "ArrowDown")  (+ dist))))))))]
  (defscene ship-movement
    :params game-state
    :on-mount (fn [_]
                (when-let [stop @stop-loop!] (stop))
                (when-let [{:keys [dispose!]} @kb-ref] (dispose!))
                ;; (reset! game-state {:x 100.0 :y 100.0 :fps 0})
                (reset! game-state
                        {:fps 0
                         :universe (-> {}
                                       (assoc-in [:tribes :y]

                                                 {:colour 0xffaa33
                                                  :strategy :passive  ;; FOR NOW
                                                  :production {:primary :y
                                                               :secondary-1 :ry
                                                               :secondary-2 :yg
                                                               :surplus-1 :r
                                                               :surplus-2 :g}})
                                       (assoc-in [:tribes :y :ships :y-1]
                                                 {
                                                  :pos
                                                  {
                                                   :x 0
                                                   :y 0
                                                   }})
                                       )})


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


      [pixi-universe {:universe (:universe @game-state)}]


      #_[:div
       [:p "Arrow keys to move | FPS: " fps]
       [:div {:style {:position "relative"
                      :width "300px"
                      :height "200px"
                      :border "1px solid #ccc"
                      :overflow "hidden"}}
        [:div {:style {:position "absolute"
                       ;; Use GPU translate3d instead of top/left for smoother animation
                       :transform (str "translate3d(" x "px, " y "px, 0)")
                       :width "20px"
                       :height "20px"
                       :background "dodgerblue"}}]]])))
