(ns viewer.core
  (:require
   ["react" :as react]
   [reagent.dom :as rdom]
   [reagent.core :as r]
   [re-frame.core :as re-frame]
   [re-pressed.core :as rp]
   [breaking-point.core :as bp]
   [viewer.keyboard :as kb]
   [viewer.events :as events]
   [viewer.views :as views]
   [viewer.config :as config]))

(defn dev-setup []
  (when config/debug?
    (println "dev mode")))

;; key codes: https://github.com/google/closure-library/blob/master/closure/goog/events/keycodes.js#L27

(defn dispatch-keyboard-rules []
  (let [w {:keyCode 87}
        s {:keyCode 83}
        left {:keyCode 37}
        right {:keyCode 39}
        up {:keyCode 38}
        down {:keyCode 40}
        a {:keyCode 65}
        d {:keyCode 68}
        esc {:keyCode 27}
        ]
    (re-frame/dispatch-sync
     [::rp/set-keydown-rules
      {:event-keys [
                    [[::events/set-ship-thrust 1.0] [ w ]]
                    [[::events/set-ship-thrust -1.0] [ s ]]
                    [[::events/set-ship-rudder -1.0] [ left ]]
                    [[::events/set-ship-rudder 1.0] [ right ]]

                    [[::events/update-fbs :primary true] [ up ]]
                    [[::events/update-fbs :secondary true] [ down ]]

                    [[::events/set-ship-strafe -1.0] [ a ]]
                    [[::events/set-ship-strafe 1.0] [ d ]]
                    ]
       ;; :clear-keys [[esc]]
       }])
    (re-frame/dispatch-sync
     [::rp/set-keyup-rules
      {:event-keys [
                    [[::events/set-ship-thrust 0.0] [ w ]]
                    [[::events/set-ship-thrust 0.0] [ s ]]
                    [[::events/set-ship-rudder 0.0] [ left ]]
                    [[::events/set-ship-rudder 0.0] [ right ]]

                    [[::events/update-fbs :primary false] [ up ]]
                    [[::events/update-fbs :secondary false] [ down ]]

                    [[::events/set-ship-strafe 0.0] [ a ]]
                    [[::events/set-ship-strafe 0.0] [ d ]]
                    ]
       ;; :clear-keys [[esc]]
       }])))

(defn ^:dev/after-load mount-root []
  (re-frame/clear-subscription-cache!)
  (let [root-el (.getElementById js/document "app")]
    (rdom/unmount-component-at-node root-el)
    (rdom/render [views/main-panel] root-el)))

(defn init []
  (re-frame/dispatch-sync [::events/initialize-db])
  (re-frame/dispatch-sync [::events/initialize-touch-listener])
  (re-frame/dispatch-sync [::rp/add-keyboard-event-listener "keydown"])
  (re-frame/dispatch-sync [::rp/add-keyboard-event-listener "keyup"])
  (re-frame/dispatch-sync [::bp/set-breakpoints
                           {:breakpoints [:mobile
                                          768
                                          :tablet
                                          992
                                          :small-monitor
                                          1200
                                          :large-monitor]
                            :debounce-ms 166}])
  (dispatch-keyboard-rules)
  (dev-setup)
  (mount-root)

  (js/setInterval
   (fn []
     (let [t (.getTime (js/Date.))]
       (re-frame/dispatch [::events/game-cycle t])))
   10))

;; (defn- key-inspector-inner []
;;   (let [[held-keys set-held-keys!] (react/useState #{})]
;;     (react/useEffect
;;      (fn []
;;        (kb/listen-keys!
;;         {:on-down (fn [^js e]
;;                     (when-not (.-repeat e)
;;                       (set-held-keys! #(conj % (.-key e)))))
;;          :on-up   (fn [^js e]
;;                     (set-held-keys! #(disj % (.-key e))))}))
;;      #js [])

;;     [:div
;;      [:h4 "Active Keys:"]
;;      [:pre (pr-str held-keys)]]))

;; (defn key-inspector []
;;   [:f> key-inspector-inner])


;; (defn key-inspector []
;;   (r/with-let [held-keys (r/atom #{})
;;                unlisten  (kb/track-held-keys! held-keys)]
;;     [:div
;;      [:h4 "Active Keys:"]
;;      [:pre (pr-str @held-keys)]]
;;     (finally
;;       (unlisten))))

;; (defn key-inspector []
;;   (r/with-let [held-keys (r/atom #{})
;;                unlisten  (kb/track-held-keys! held-keys)]  ;; <-- 1. Bound here
;;     [:div
;;      [:h4 "Active Keys:"]
;;      [:pre (pr-str @held-keys)]]
;;     (finally
;;       (unlisten))))                                         ;; <-- 2. Inside r/with-let!

#_(defn shortcut-listener []
  (r/with-let [last-event (r/atom nil)
               unlisten   (kb/listen-keys!
                           {:on-down #(reset! last-event (str "Down: " (.-key %)))
                            :on-up   #(reset! last-event (str "Up: " (.-key %)))})]
    [:p (or @last-event "Press any key...")]
    (finally
      (unlisten))))

;; (defn shortcut-listener-inner []
;;   ;; (let [last-event (r/use-state nil)] ;; or (react/useState nil)
;;   (let [last-event (react/useState nil)] ;; or (react/useState nil)
;;     (react/useEffect
;;      (fn []
;;        (kb/listen-keys!
;;         {:on-down #(reset! last-event (str "Down: " (.-key %)))
;;          :on-up   #(reset! last-event (str "Up: " (.-key %)))}))
;;      #js [])
;;     [:p (or @last-event "Press any key...")]))

;; (defn shortcut-listener []
;;   [:f> shortcut-listener-inner])



;; (defn- shortcut-listener-inner []
;;   (let [[last-event set-last-event!] (react/useState nil)]
;;     (react/useEffect
;;      (fn []
;;        (kb/listen-keys!
;;         {:on-down (fn [^js e]
;;                     (set-last-event! (str "Down: " (.-key e))))
;;          :on-up   (fn [^js e]
;;                     (set-last-event! (str "Up: " (.-key e))))}))
;;      #js [])

;;     [:p (or last-event "Press any key...")]))

;; (defn shortcut-listener []
;;   [:f> shortcut-listener-inner])


#_(defn app []
  [:div
   [:h2 "My App"]
   [key-inspector]])
