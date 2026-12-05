goog.provide('viewer.keyboard_scenes');
portfolio.data.register_scene_BANG_(portfolio.reagent_18.create_scene(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.keyboard-scenes","keyboard-tracker","viewer.keyboard-scenes/keyboard-tracker",203228297),new cljs.core.Keyword(null,"line","line",212345235),5,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__47889__delegate = function (___44020__auto__){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.keyboard.with_held_keys,(function (held_keys){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Active Keys:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(held_keys)], 0))], null)], null);
})], null);
};
var G__47889 = function (var_args){
var ___44020__auto__ = null;
if (arguments.length > 0) {
var G__47890__i = 0, G__47890__a = new Array(arguments.length -  0);
while (G__47890__i < G__47890__a.length) {G__47890__a[G__47890__i] = arguments[G__47890__i + 0]; ++G__47890__i;}
  ___44020__auto__ = new cljs.core.IndexedSeq(G__47890__a,0,null);
} 
return G__47889__delegate.call(this,___44020__auto__);};
G__47889.cljs$lang$maxFixedArity = 0;
G__47889.cljs$lang$applyTo = (function (arglist__47891){
var ___44020__auto__ = cljs.core.seq(arglist__47891);
return G__47889__delegate(___44020__auto__);
});
G__47889.cljs$core$IFn$_invoke$arity$variadic = G__47889__delegate;
return G__47889;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[kb/with-held-keys\n (fn\n  [held-keys]\n  [:div [:h4 \"Active Keys:\"] [:pre (pr-str @held-keys)]])]"], null)));
portfolio.data.register_scene_BANG_(portfolio.reagent_18.create_scene(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.keyboard-scenes","st-controls","viewer.keyboard-scenes/st-controls",-365603709),new cljs.core.Keyword(null,"line","line",212345235),12,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__47892__delegate = function (___44020__auto__){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.keyboard.with_held_keys,(function (held_keys){
var thrust = ((((cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowUp")) && ((!(cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowDown"))))))?1.0:((((cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowDown")) && ((!(cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowUp"))))))?-1.0:0.0
));
var rudder = ((((cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowLeft")) && ((!(cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowRight"))))))?-1.0:((((cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowRight")) && ((!(cljs.core.contains_QMARK_(cljs.core.deref(held_keys),"ArrowLeft"))))))?1.0:0.0
));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Thrust:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.str.cljs$core$IFn$_invoke$arity$1(thrust)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Rudder:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.str.cljs$core$IFn$_invoke$arity$1(rudder)], null)], null);
})], null);
};
var G__47892 = function (var_args){
var ___44020__auto__ = null;
if (arguments.length > 0) {
var G__47893__i = 0, G__47893__a = new Array(arguments.length -  0);
while (G__47893__i < G__47893__a.length) {G__47893__a[G__47893__i] = arguments[G__47893__i + 0]; ++G__47893__i;}
  ___44020__auto__ = new cljs.core.IndexedSeq(G__47893__a,0,null);
} 
return G__47892__delegate.call(this,___44020__auto__);};
G__47892.cljs$lang$maxFixedArity = 0;
G__47892.cljs$lang$applyTo = (function (arglist__47894){
var ___44020__auto__ = cljs.core.seq(arglist__47894);
return G__47892__delegate(___44020__auto__);
});
G__47892.cljs$core$IFn$_invoke$arity$variadic = G__47892__delegate;
return G__47892;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[kb/with-held-keys\n (fn\n  [held-keys]\n  (let [thrust\n    (cond\n     (and\n      (contains? @held-keys \"ArrowUp\")\n      (not (contains? @held-keys \"ArrowDown\")))\n     1.0\n     (and\n      (contains? @held-keys \"ArrowDown\")\n      (not (contains? @held-keys \"ArrowUp\")))\n     -1.0\n     :else\n     0.0)\n    rudder\n    (cond\n     (and\n      (contains? @held-keys \"ArrowLeft\")\n      (not (contains? @held-keys \"ArrowRight\")))\n     -1.0\n     (and\n      (contains? @held-keys \"ArrowRight\")\n      (not (contains? @held-keys \"ArrowLeft\")))\n     1.0\n     :else\n     0.0)]\n   [:div\n    [:h4 \"Thrust:\"]\n    [:pre (str thrust)]\n    [:h4 \"Rudder:\"]\n    [:pre (str rudder)]]))]",new cljs.core.Keyword(null,"title","title",636505583),"ST Controls"], null)));

//# sourceMappingURL=viewer.keyboard_scenes.js.map
