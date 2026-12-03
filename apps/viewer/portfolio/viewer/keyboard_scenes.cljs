(ns viewer.keyboard-scenes
  (:require [portfolio.reagent-18 :refer-macros [defscene]]
            [viewer.keyboard :as kb]))

(defscene keyboard-tracker
  [kb/with-held-keys
   (fn [held-keys]
     [:div
      [:h4 "Active Keys:"]
      [:pre (pr-str @held-keys)]])])

