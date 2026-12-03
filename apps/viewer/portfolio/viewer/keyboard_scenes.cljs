;; (ns viewer.keyboard-scenes
;;   (:require
;;    [portfolio.reagent :refer-macros [defscene]] ;; or portfolio.reagent
;;    [reagent.core :as r]
;;    ;; [portfolio.reagent-18 :refer-macros [defscene]] ;; or portfolio.reagent
;;    [viewer.keyboard :as kb]
;;    [viewer.core :refer [key-inspector shortcut-listener]]))

;; ;; (defscene keyboard-tracker
;; ;;   [key-inspector])

;; ;; (defscene single-key-events
;; ;;   [shortcut-listener])

;; #_(defscene track-keys

;;   (r/with-let [held-keys (r/atom #{})
;;                unlisten  (kb/track-held-keys! held-keys)]  ;; <-- 1. Bound here
;;     [:div
;;      [:h4 "Active Keys:"]
;;      [:pre (pr-str @held-keys)]]
;;     (finally
;;       (unlisten)))

;;   )


(ns viewer.keyboard-scenes
  (:require [portfolio.reagent-18 :refer-macros [defscene]]
            [viewer.keyboard :as kb]))

(defscene keyboard-tracker
  [kb/with-held-keys
   (fn [held-keys]
     [:div
      [:h4 "Active Keys:"]
      [:pre (pr-str @held-keys)]])])

