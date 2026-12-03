;; (ns viewer.keyboard
;;   (:require [goog.events :as events]
;;             [goog.events.EventType :as EventType]))

;; (defn listen-keys!
;;   "Attaches keydown and keyup listeners to `target` (defaults to js/document).
;;    `handlers` is a map with optional :on-down and :on-up functions.
;;    Returns a zero-arg cleanup function."
;;   ([handlers]
;;    (listen-keys! js/document handlers))
;;   ([target {:keys [on-down on-up]}]
;;    (let [down-key (when on-down
;;                     (events/listen target EventType/KEYDOWN on-down))
;;          up-key   (when on-up
;;                     (events/listen target EventType/KEYUP on-up))]
;;      (fn []
;;        (when down-key (events/unlistenByKey down-key))
;;        (when up-key   (events/unlistenByKey up-key))))))

;; (defn track-held-keys!
;;   "Populates `state-atom` (a set) with currently pressed keys.
;;    Ignores auto-repeat keydown events. Returns a cleanup function."
;;   ([state-atom]
;;    (track-held-keys! js/document state-atom))
;;   ([target state-atom]
;;    (listen-keys!
;;     target
;;     {:on-down (fn [e]
;;                 (when-not (.-repeat e)
;;                   (swap! state-atom conj (.-key e))))
;;      :on-up   (fn [e]
                ;; (swap! state-atom disj (.-key e)))})))


(ns viewer.keyboard
  (:require ["react" :as react]
            [goog.events :as events]
            [goog.events.EventType :as EventType]
            [reagent.core :as r]))

(defn create-held-keys
  "Creates a Reagent atom initialized to #{} and attaches listeners to `target`
   (defaults to js/document) to keep it updated with currently held keys.
   Clears the set on window blur so keys don't stick when switching tabs.
   Returns {:held-keys <ratom>, :dispose! <cleanup-fn>}."
  ([]
   (create-held-keys js/document))
  ([target]
   (let [held-keys (r/atom #{})
         on-down   (fn [^js e]
                     (when-not (.-repeat e)
                       (swap! held-keys conj (.-key e))))
         on-up     (fn [^js e]
                     (swap! held-keys disj (.-key e)))
         on-blur   (fn [_]
                     (reset! held-keys #{}))
         down-key  (events/listen target EventType/KEYDOWN on-down)
         up-key    (events/listen target EventType/KEYUP on-up)
         blur-key  (events/listen js/window EventType/BLUR on-blur)]
     {:held-keys held-keys
      :dispose!  (fn []
                   (events/unlistenByKey down-key)
                   (events/unlistenByKey up-key)
                   (events/unlistenByKey blur-key)
                   (reset! held-keys #{}))})))

(defn use-held-keys
  "React hook that manages a held-keys ratom for the lifetime of a component.
   Must be called inside a Reagent :f> functional component.
   Returns the `held-keys` ratom."
  ([]
   (use-held-keys js/document))
  ([target]
   (let [[{:keys [held-keys dispose!]}] (react/useState #(create-held-keys target))]
     (react/useEffect
      (fn [] dispose!)
      #js [dispose!])
     held-keys)))

(defn- with-held-keys-inner [target render-fn]
  (let [held-keys (use-held-keys target)]
    [render-fn held-keys]))

(defn with-held-keys
  "Reagent wrapper component that mounts a held-keys listener and renders
   [render-fn held-keys]. Automatically cleans up on unmount."
  ([render-fn]
   [with-held-keys js/document render-fn])
  ([target render-fn]
   [:f> with-held-keys-inner target render-fn]))
