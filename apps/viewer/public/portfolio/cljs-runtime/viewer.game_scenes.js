goog.provide('viewer.game_scenes');
var game_state_47880 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(100),new cljs.core.Keyword(null,"y","y",-1757859776),(100),new cljs.core.Keyword(null,"ticks","ticks",-406190313),(0)], null));
var interval_id_47881 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var kb_ref_47882 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__47883 = (function (){
var held = (function (){var G__47812 = cljs.core.deref(kb_ref_47882);
var G__47812__$1 = (((G__47812 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__47812));
if((G__47812__$1 == null)){
return null;
} else {
return cljs.core.deref(G__47812__$1);
}
})();
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_47880,(function (p__47817){
var map__47818 = p__47817;
var map__47818__$1 = cljs.core.__destructure_map(map__47818);
var state = map__47818__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47818__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47818__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"ticks","ticks",-406190313),cljs.core.inc),new cljs.core.Keyword(null,"x","x",2099068185),(function (){var G__47820 = x;
var G__47820__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__47820 - (5)):G__47820);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__47820__$1 + (5));
} else {
return G__47820__$1;
}
})()),new cljs.core.Keyword(null,"y","y",-1757859776),(function (){var G__47823 = y;
var G__47823__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__47823 - (5)):G__47823);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__47823__$1 + (5));
} else {
return G__47823__$1;
}
})());
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent_18.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.game-scenes","player-movement-loop","viewer.game-scenes/player-movement-loop",2057551372),new cljs.core.Keyword(null,"line","line",212345235),21,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__47884__delegate = function (state,args){
var map__47878 = cljs.core.deref(state);
var map__47878__$1 = cljs.core.__destructure_map(map__47878);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47878__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47878__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var ticks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47878__$1,new cljs.core.Keyword(null,"ticks","ticks",-406190313));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Use Arrow keys to move (Ticks: ",ticks,")"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"position","position",-2011731912),"relative",new cljs.core.Keyword(null,"width","width",-384071477),"300px",new cljs.core.Keyword(null,"height","height",1025178622),"200px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #ccc"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"left","left",-399115937),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(x),"px"].join(''),new cljs.core.Keyword(null,"top","top",-1856271961),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(y),"px"].join(''),new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"background","background",-863952629),"dodgerblue"], null)], null)], null)], null)], null);
};
var G__47884 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__47885__i = 0, G__47885__a = new Array(arguments.length -  1);
while (G__47885__i < G__47885__a.length) {G__47885__a[G__47885__i] = arguments[G__47885__i + 1]; ++G__47885__i;}
  args = new cljs.core.IndexedSeq(G__47885__a,0,null);
} 
return G__47884__delegate.call(this,state,args);};
G__47884.cljs$lang$maxFixedArity = 1;
G__47884.cljs$lang$applyTo = (function (arglist__47886){
var state = cljs.core.first(arglist__47886);
var args = cljs.core.rest(arglist__47886);
return G__47884__delegate(state,args);
});
G__47884.cljs$core$IFn$_invoke$arity$variadic = G__47884__delegate;
return G__47884;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y ticks]} @state]\n [:div\n  [:p \"Use Arrow keys to move (Ticks: \" ticks \")\"]\n  [:div\n   {:style\n    {:position \"relative\",\n     :width \"300px\",\n     :height \"200px\",\n     :border \"1px solid #ccc\"}}\n   [:div\n    {:style\n     {:position \"absolute\",\n      :left (str x \"px\"),\n      :top (str y \"px\"),\n      :width \"20px\",\n      :height \"20px\",\n      :background \"dodgerblue\"}}]]])",new cljs.core.Keyword(null,"params","params",710516235),game_state_47880,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_state){
cljs.core.reset_BANG_(game_state_47880,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(100),new cljs.core.Keyword(null,"y","y",-1757859776),(100),new cljs.core.Keyword(null,"ticks","ticks",-406190313),(0)], null));

cljs.core.reset_BANG_(kb_ref_47882,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(interval_id_47881,setInterval(tick_BANG__47883,(16)));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_state){
var temp__5823__auto___47887 = cljs.core.deref(interval_id_47881);
if(cljs.core.truth_(temp__5823__auto___47887)){
var id_47888 = temp__5823__auto___47887;
clearInterval(id_47888);

cljs.core.reset_BANG_(interval_id_47881,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_47882);
if(cljs.core.truth_(temp__5823__auto__)){
var map__47879 = temp__5823__auto__;
var map__47879__$1 = cljs.core.__destructure_map(map__47879);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47879__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_47882,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.game_scenes.js.map
