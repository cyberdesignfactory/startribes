goog.provide('viewer.keyboard_scenes');
portfolio.data.register_scene_BANG_(portfolio.reagent_18.create_scene(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.keyboard-scenes","keyboard-tracker","viewer.keyboard-scenes/keyboard-tracker",203228297),new cljs.core.Keyword(null,"line","line",212345235),5,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__33292__delegate = function (___33068__auto__){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [viewer.keyboard.with_held_keys,(function (held_keys){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),"Active Keys:"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(held_keys)], 0))], null)], null);
})], null);
};
var G__33292 = function (var_args){
var ___33068__auto__ = null;
if (arguments.length > 0) {
var G__33293__i = 0, G__33293__a = new Array(arguments.length -  0);
while (G__33293__i < G__33293__a.length) {G__33293__a[G__33293__i] = arguments[G__33293__i + 0]; ++G__33293__i;}
  ___33068__auto__ = new cljs.core.IndexedSeq(G__33293__a,0,null);
} 
return G__33292__delegate.call(this,___33068__auto__);};
G__33292.cljs$lang$maxFixedArity = 0;
G__33292.cljs$lang$applyTo = (function (arglist__33294){
var ___33068__auto__ = cljs.core.seq(arglist__33294);
return G__33292__delegate(___33068__auto__);
});
G__33292.cljs$core$IFn$_invoke$arity$variadic = G__33292__delegate;
return G__33292;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"[kb/with-held-keys\n (fn\n  [held-keys]\n  [:div [:h4 \"Active Keys:\"] [:pre (pr-str @held-keys)]])]"], null)));

//# sourceMappingURL=viewer.keyboard_scenes.js.map
