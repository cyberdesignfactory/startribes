(ns viewer.game-scenes
  (:require [portfolio.reagent-18 :refer-macros [defscene]] ;; or portfolio.reagent
            [reagent.core :as r]
            [viewer.keyboard :as kb]))

(let [game-state  (r/atom {:x 100 :y 100 :ticks 0})
      interval-id (atom nil)
      kb-ref      (atom nil)
      tick!       (fn []
                    (let [held (some-> @kb-ref :held-keys deref)]
                      (swap! game-state
                             (fn [{:keys [x y] :as state}]
                               (-> state
                                   (update :ticks inc)
                                   (assoc :x (cond-> x
                                               (contains? held "ArrowLeft")  (- 5)
                                               (contains? held "ArrowRight") (+ 5)))
                                   (assoc :y (cond-> y
                                               (contains? held "ArrowUp")    (- 5)
                                               (contains? held "ArrowDown")  (+ 5))))))))]
  (defscene player-movement-loop
    :params game-state
    :on-mount (fn [_state]
                ;; Reset state on mount if desired
                (reset! game-state {:x 100 :y 100 :ticks 0})
                ;; Start keyboard listener
                (reset! kb-ref (kb/create-held-keys))
                ;; Start ~60fps game loop (16ms)
                (reset! interval-id (js/setInterval tick! 16)))
    :on-unmount (fn [_state]
                  ;; Stop game loop
                  (when-let [id @interval-id]
                    (js/clearInterval id)
                    (reset! interval-id nil))
                  ;; Clean up keyboard listener
                  (when-let [{:keys [dispose!]} @kb-ref]
                    (dispose!)
                    (reset! kb-ref nil)))
    [state]
    (let [{:keys [x y ticks]} @state]
      [:div
       [:p "Use Arrow keys to move (Ticks: " ticks ")"]
       [:div {:style {:position "relative"
                      :width "300px"
                      :height "200px"
                      :border "1px solid #ccc"}}
        [:div {:style {:position "absolute"
                       :left (str x "px")
                       :top (str y "px")
                       :width "20px"
                       :height "20px"
                       :background "dodgerblue"}}]]])))
