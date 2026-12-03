(ns viewer.keyboard
  (:require [goog.events :as events]
            [goog.events.EventType :as EventType]))

(defn listen-keys!
  "Attaches keydown and keyup listeners to `target` (defaults to js/document).
   `handlers` is a map with optional :on-down and :on-up functions.
   Returns a zero-arg cleanup function."
  ([handlers]
   (listen-keys! js/document handlers))
  ([target {:keys [on-down on-up]}]
   (let [down-key (when on-down
                    (events/listen target EventType/KEYDOWN on-down))
         up-key   (when on-up
                    (events/listen target EventType/KEYUP on-up))]
     (fn []
       (when down-key (events/unlistenByKey down-key))
       (when up-key   (events/unlistenByKey up-key))))))

(defn track-held-keys!
  "Populates `state-atom` (a set) with currently pressed keys.
   Ignores auto-repeat keydown events. Returns a cleanup function."
  ([state-atom]
   (track-held-keys! js/document state-atom))
  ([target state-atom]
   (listen-keys!
    target
    {:on-down (fn [e]
                (when-not (.-repeat e)
                  (swap! state-atom conj (.-key e))))
     :on-up   (fn [e]
                (swap! state-atom disj (.-key e)))})))

