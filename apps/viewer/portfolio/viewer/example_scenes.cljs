(ns viewer.example-scenes
  (:require [
             ;; portfolio.replicant :refer-macros [defscene]
             portfolio.reagent :refer-macros [defscene]
             ;; portfolio.reagent-18 :refer-macros [defscene]
             ]

            [portfolio.ui :as portfolio]
            ;; [my-app.components :as ui]
            [components.pixi.universe :refer [pixi-universe]]
            ))

;; (defscene primary-button
;;   (ui/button {:variant :primary} "Save Changesx"))

;; (defscene disabled-button
;;   (ui/button {:variant :primary :disabled? true} "Save Changes"))


(defscene example-text
  [:div [:p "Hello Rob!!"]])

(defn render-button [data]
  [:button.button (:text data)])

(defscene reusable-fn
  :params {:text "Click the button!"}
  render-button)

(defscene name
  :params (atom {:title "Hello world!"})
  [store portfolio-opts]
  [:h1 (:title @store)])

(defscene pixi-universe
  [pixi-universe {:universe (-> {}
                                (assoc-in [:tribes :y]

                                          {:colour 0xffaa33
                                           :strategy :passive  ;; FOR NOW
                                           :production {:primary :y
                                                        :secondary-1 :ry
                                                        :secondary-2 :yg
                                                        :surplus-1 :r
                                                        :surplus-2 :g}})
                                (assoc-in [:tribes :y :ships :y-1] {})
                                )}])


(defn shuffle-titles [store titles]
  (swap! store assoc :idx 0)
  (js/setInterval
   (fn []
     (swap! store
            (fn [state]
              (let [idx (mod (inc (:idx state)) (count titles))]
                (assoc state
                       :title (nth titles idx)
                       :idx idx)))))
   2000))

(defscene changing-name
  :params (atom {})
  :on-mount (fn [store]
              (let [titles ["I am the first title"
                            "It is time for the second title"]]
                (swap! store assoc :timer (shuffle-titles store titles))))
  :on-unmount (fn [store]
                (js/clearInterval (:timer @store)))
  [store]
  [:h1 (:title @store)])

(defn ^:export init []
  (portfolio/start!
   {:config {:css-paths ["/css/main.css"]
             :viewport/defaults {:background/background-color "#f8fafc"}}}))
