goog.provide('viewer.game_raf_scenes');
var speed_32847 = 300.0;
var game_state_32848 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),100.0,new cljs.core.Keyword(null,"y","y",-1757859776),100.0,new cljs.core.Keyword(null,"fps","fps",683533296),(0)], null));
var kb_ref_32849 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var stop_loop_BANG__32850 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__32851 = (function (dt){
var held = (function (){var G__32839 = cljs.core.deref(kb_ref_32849);
var G__32839__$1 = (((G__32839 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__32839));
if((G__32839__$1 == null)){
return null;
} else {
return cljs.core.deref(G__32839__$1);
}
})();
var dist = (speed_32847 * dt);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_32848,(function (p__32840){
var map__32841 = p__32840;
var map__32841__$1 = cljs.core.__destructure_map(map__32841);
var state = map__32841__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32841__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32841__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"fps","fps",683533296),(((dt > (0)))?Math.round((1.0 / dt)):(0))),new cljs.core.Keyword(null,"x","x",2099068185),(function (){var G__32842 = x;
var G__32842__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__32842 - dist):G__32842);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__32842__$1 + dist);
} else {
return G__32842__$1;
}
})()),new cljs.core.Keyword(null,"y","y",-1757859776),(function (){var G__32843 = y;
var G__32843__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__32843 - dist):G__32843);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__32843__$1 + dist);
} else {
return G__32843__$1;
}
})());
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.game-raf-scenes","smooth-player-movement","viewer.game-raf-scenes/smooth-player-movement",-321404499),new cljs.core.Keyword(null,"line","line",212345235),24,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__32852__delegate = function (state,args){
var map__32844 = cljs.core.deref(state);
var map__32844__$1 = cljs.core.__destructure_map(map__32844);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32844__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32844__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var fps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32844__$1,new cljs.core.Keyword(null,"fps","fps",683533296));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Arrow keys to move | FPS: ",fps], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"position","position",-2011731912),"relative",new cljs.core.Keyword(null,"width","width",-384071477),"300px",new cljs.core.Keyword(null,"height","height",1025178622),"200px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #ccc",new cljs.core.Keyword(null,"overflow","overflow",2058931880),"hidden"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"transform","transform",1381301764),["translate3d(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(x),"px, ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(y),"px, 0)"].join(''),new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"background","background",-863952629),"dodgerblue"], null)], null)], null)], null)], null);
};
var G__32852 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__32853__i = 0, G__32853__a = new Array(arguments.length -  1);
while (G__32853__i < G__32853__a.length) {G__32853__a[G__32853__i] = arguments[G__32853__i + 1]; ++G__32853__i;}
  args = new cljs.core.IndexedSeq(G__32853__a,0,null);
} 
return G__32852__delegate.call(this,state,args);};
G__32852.cljs$lang$maxFixedArity = 1;
G__32852.cljs$lang$applyTo = (function (arglist__32854){
var state = cljs.core.first(arglist__32854);
var args = cljs.core.rest(arglist__32854);
return G__32852__delegate(state,args);
});
G__32852.cljs$core$IFn$_invoke$arity$variadic = G__32852__delegate;
return G__32852;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y fps]} @state]\n [:div\n  [:p \"Arrow keys to move | FPS: \" fps]\n  [:div\n   {:style\n    {:position \"relative\",\n     :width \"300px\",\n     :height \"200px\",\n     :border \"1px solid #ccc\",\n     :overflow \"hidden\"}}\n   [:div\n    {:style\n     {:position \"absolute\",\n      :transform (str \"translate3d(\" x \"px, \" y \"px, 0)\"),\n      :width \"20px\",\n      :height \"20px\",\n      :background \"dodgerblue\"}}]]])",new cljs.core.Keyword(null,"params","params",710516235),game_state_32848,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_){
var temp__5823__auto___32855 = cljs.core.deref(stop_loop_BANG__32850);
if(cljs.core.truth_(temp__5823__auto___32855)){
var stop_32856 = temp__5823__auto___32855;
(stop_32856.cljs$core$IFn$_invoke$arity$0 ? stop_32856.cljs$core$IFn$_invoke$arity$0() : stop_32856.call(null, ));
} else {
}

var temp__5823__auto___32857 = cljs.core.deref(kb_ref_32849);
if(cljs.core.truth_(temp__5823__auto___32857)){
var map__32845_32858 = temp__5823__auto___32857;
var map__32845_32859__$1 = cljs.core.__destructure_map(map__32845_32858);
var dispose_BANG__32860 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32845_32859__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG__32860.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG__32860.cljs$core$IFn$_invoke$arity$0() : dispose_BANG__32860.call(null, ));
} else {
}

cljs.core.reset_BANG_(game_state_32848,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),100.0,new cljs.core.Keyword(null,"y","y",-1757859776),100.0,new cljs.core.Keyword(null,"fps","fps",683533296),(0)], null));

cljs.core.reset_BANG_(kb_ref_32849,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(stop_loop_BANG__32850,viewer.game_loop.start_raf_loop_BANG_(tick_BANG__32851));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_){
var temp__5823__auto___32861 = cljs.core.deref(stop_loop_BANG__32850);
if(cljs.core.truth_(temp__5823__auto___32861)){
var stop_32862 = temp__5823__auto___32861;
(stop_32862.cljs$core$IFn$_invoke$arity$0 ? stop_32862.cljs$core$IFn$_invoke$arity$0() : stop_32862.call(null, ));

cljs.core.reset_BANG_(stop_loop_BANG__32850,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_32849);
if(cljs.core.truth_(temp__5823__auto__)){
var map__32846 = temp__5823__auto__;
var map__32846__$1 = cljs.core.__destructure_map(map__32846);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32846__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_32849,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.game_raf_scenes.js.map
