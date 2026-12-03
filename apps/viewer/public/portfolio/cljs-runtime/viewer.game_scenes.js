goog.provide('viewer.game_scenes');
var game_state_32818 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(100),new cljs.core.Keyword(null,"y","y",-1757859776),(100),new cljs.core.Keyword(null,"ticks","ticks",-406190313),(0)], null));
var interval_id_32819 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var kb_ref_32820 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__32821 = (function (){
var held = (function (){var G__32804 = cljs.core.deref(kb_ref_32820);
var G__32804__$1 = (((G__32804 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__32804));
if((G__32804__$1 == null)){
return null;
} else {
return cljs.core.deref(G__32804__$1);
}
})();
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_32818,(function (p__32805){
var map__32806 = p__32805;
var map__32806__$1 = cljs.core.__destructure_map(map__32806);
var state = map__32806__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32806__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32806__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"ticks","ticks",-406190313),cljs.core.inc),new cljs.core.Keyword(null,"x","x",2099068185),(function (){var G__32807 = x;
var G__32807__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__32807 - (5)):G__32807);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__32807__$1 + (5));
} else {
return G__32807__$1;
}
})()),new cljs.core.Keyword(null,"y","y",-1757859776),(function (){var G__32808 = y;
var G__32808__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__32808 - (5)):G__32808);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__32808__$1 + (5));
} else {
return G__32808__$1;
}
})());
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent_18.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.game-scenes","player-movement-loop","viewer.game-scenes/player-movement-loop",2057551372),new cljs.core.Keyword(null,"line","line",212345235),21,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__32831__delegate = function (state,args){
var map__32809 = cljs.core.deref(state);
var map__32809__$1 = cljs.core.__destructure_map(map__32809);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32809__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32809__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var ticks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32809__$1,new cljs.core.Keyword(null,"ticks","ticks",-406190313));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Use Arrow keys to move (Ticks: ",ticks,")"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"position","position",-2011731912),"relative",new cljs.core.Keyword(null,"width","width",-384071477),"300px",new cljs.core.Keyword(null,"height","height",1025178622),"200px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #ccc"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"left","left",-399115937),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(x),"px"].join(''),new cljs.core.Keyword(null,"top","top",-1856271961),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(y),"px"].join(''),new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"background","background",-863952629),"dodgerblue"], null)], null)], null)], null)], null);
};
var G__32831 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__32832__i = 0, G__32832__a = new Array(arguments.length -  1);
while (G__32832__i < G__32832__a.length) {G__32832__a[G__32832__i] = arguments[G__32832__i + 1]; ++G__32832__i;}
  args = new cljs.core.IndexedSeq(G__32832__a,0,null);
} 
return G__32831__delegate.call(this,state,args);};
G__32831.cljs$lang$maxFixedArity = 1;
G__32831.cljs$lang$applyTo = (function (arglist__32833){
var state = cljs.core.first(arglist__32833);
var args = cljs.core.rest(arglist__32833);
return G__32831__delegate(state,args);
});
G__32831.cljs$core$IFn$_invoke$arity$variadic = G__32831__delegate;
return G__32831;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y ticks]} @state]\n [:div\n  [:p \"Use Arrow keys to move (Ticks: \" ticks \")\"]\n  [:div\n   {:style\n    {:position \"relative\",\n     :width \"300px\",\n     :height \"200px\",\n     :border \"1px solid #ccc\"}}\n   [:div\n    {:style\n     {:position \"absolute\",\n      :left (str x \"px\"),\n      :top (str y \"px\"),\n      :width \"20px\",\n      :height \"20px\",\n      :background \"dodgerblue\"}}]]])",new cljs.core.Keyword(null,"params","params",710516235),game_state_32818,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_state){
cljs.core.reset_BANG_(game_state_32818,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(100),new cljs.core.Keyword(null,"y","y",-1757859776),(100),new cljs.core.Keyword(null,"ticks","ticks",-406190313),(0)], null));

cljs.core.reset_BANG_(kb_ref_32820,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(interval_id_32819,setInterval(tick_BANG__32821,(16)));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_state){
var temp__5823__auto___32834 = cljs.core.deref(interval_id_32819);
if(cljs.core.truth_(temp__5823__auto___32834)){
var id_32835 = temp__5823__auto___32834;
clearInterval(id_32835);

cljs.core.reset_BANG_(interval_id_32819,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_32820);
if(cljs.core.truth_(temp__5823__auto__)){
var map__32810 = temp__5823__auto__;
var map__32810__$1 = cljs.core.__destructure_map(map__32810);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32810__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_32820,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.game_scenes.js.map
