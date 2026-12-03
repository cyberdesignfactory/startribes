(ns viewer.keyboard-scenes
  (:require [portfolio.reagent-18 :refer-macros [defscene]]
            [viewer.keyboard :as kb]))

(defscene keyboard-tracker
  [kb/with-held-keys
   (fn [held-keys]
     [:div
      [:h4 "Active Keys:"]
      [:pre (pr-str @held-keys)]])])

(defscene st-controls
  :title "ST Controls"
  [kb/with-held-keys
   (fn [held-keys]

     (let [thrust
           (cond

             (and (contains? @held-keys "ArrowUp")
                  (not (contains? @held-keys "ArrowDown")))
             1.0

             (and (contains? @held-keys "ArrowDown")
                  (not (contains? @held-keys "ArrowUp")))
             -1.0

             :else 0.0)

           rudder
           (cond

             (and (contains? @held-keys "ArrowLeft")
                  (not (contains? @held-keys "ArrowRight")))
             -1.0

             (and (contains? @held-keys "ArrowRight")
                  (not (contains? @held-keys "ArrowLeft")))
             1.0

             :else 0.0)]

       [:div
        [:h4 "Thrust:"]
        [:pre (str thrust)]

        [:h4 "Rudder:"]
        [:pre (str rudder)]

        ]))])

