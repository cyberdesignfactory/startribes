(ns viewer.example-scenes
  (:require [
             ;; portfolio.replicant :refer-macros [defscene]
             portfolio.reagent :refer-macros [defscene]
             ]

            [portfolio.ui :as portfolio]
            ;; [my-app.components :as ui]
            ))

;; (defscene primary-button
;;   (ui/button {:variant :primary} "Save Changesx"))

;; (defscene disabled-button
;;   (ui/button {:variant :primary :disabled? true} "Save Changes"))


(defscene example-text
  [:div [:p "HELLO!"]]

  )

(defn ^:export init []
  (portfolio/start!
   {:config {:css-paths ["/css/main.css"]
             :viewport/defaults {:background/background-color "#f8fafc"}}}))
