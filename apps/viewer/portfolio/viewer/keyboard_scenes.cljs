(ns viewer.keyboard-scenes
  (:require
   [portfolio.reagent :refer-macros [defscene]] ;; or portfolio.reagent
   ;; [portfolio.reagent-18 :refer-macros [defscene]] ;; or portfolio.reagent
   [viewer.core :refer [key-inspector shortcut-listener]]))

(defscene keyboard-tracker
  [key-inspector])

(defscene single-key-events
  [shortcut-listener])
