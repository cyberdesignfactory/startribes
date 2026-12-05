goog.provide('viewer.ship_scenes');
var speed_33205 = 300.0;
var game_state_33206 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fps","fps",683533296),(0),new cljs.core.Keyword(null,"universe","universe",2065646361),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"strategy","strategy",-1471631918),new cljs.core.Keyword(null,"passive","passive",252884080),new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751),new cljs.core.Keyword(null,"g","g",1738089905)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null)], null))], null));
var kb_ref_33207 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var stop_loop_BANG__33208 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__33209 = (function (dt){
var held = (function (){var G__33197 = cljs.core.deref(kb_ref_33207);
var G__33197__$1 = (((G__33197 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__33197));
if((G__33197__$1 == null)){
return null;
} else {
return cljs.core.deref(G__33197__$1);
}
})();
var dist = (speed_33205 * dt);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_33206,(function (p__33198){
var map__33199 = p__33198;
var map__33199__$1 = cljs.core.__destructure_map(map__33199);
var state = map__33199__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33199__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33199__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"fps","fps",683533296),(((dt > (0)))?Math.round((1.0 / dt)):(0))),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(function (){var G__33200 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var G__33200__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__33200 - dist):G__33200);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__33200__$1 + dist);
} else {
return G__33200__$1;
}
})()),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(function (){var G__33201 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var G__33201__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__33201 - dist):G__33201);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__33201__$1 + dist);
} else {
return G__33201__$1;
}
})());
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.ship-scenes","ship-movement","viewer.ship-scenes/ship-movement",-115209230),new cljs.core.Keyword(null,"line","line",212345235),47,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__33210__delegate = function (state,args){
var map__33202 = cljs.core.deref(state);
var map__33202__$1 = cljs.core.__destructure_map(map__33202);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33202__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33202__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var fps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33202__$1,new cljs.core.Keyword(null,"fps","fps",683533296));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.universe.pixi_universe,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"universe","universe",2065646361).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(game_state_33206))], null)], null);
};
var G__33210 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__33211__i = 0, G__33211__a = new Array(arguments.length -  1);
while (G__33211__i < G__33211__a.length) {G__33211__a[G__33211__i] = arguments[G__33211__i + 1]; ++G__33211__i;}
  args = new cljs.core.IndexedSeq(G__33211__a,0,null);
} 
return G__33210__delegate.call(this,state,args);};
G__33210.cljs$lang$maxFixedArity = 1;
G__33210.cljs$lang$applyTo = (function (arglist__33212){
var state = cljs.core.first(arglist__33212);
var args = cljs.core.rest(arglist__33212);
return G__33210__delegate(state,args);
});
G__33210.cljs$core$IFn$_invoke$arity$variadic = G__33210__delegate;
return G__33210;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y fps]} @state]\n [pixi-universe {:universe (:universe @game-state)}])",new cljs.core.Keyword(null,"params","params",710516235),game_state_33206,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_){
var temp__5823__auto___33213 = cljs.core.deref(stop_loop_BANG__33208);
if(cljs.core.truth_(temp__5823__auto___33213)){
var stop_33214 = temp__5823__auto___33213;
(stop_33214.cljs$core$IFn$_invoke$arity$0 ? stop_33214.cljs$core$IFn$_invoke$arity$0() : stop_33214.call(null, ));
} else {
}

var temp__5823__auto___33215 = cljs.core.deref(kb_ref_33207);
if(cljs.core.truth_(temp__5823__auto___33215)){
var map__33203_33216 = temp__5823__auto___33215;
var map__33203_33217__$1 = cljs.core.__destructure_map(map__33203_33216);
var dispose_BANG__33218 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33203_33217__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG__33218.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG__33218.cljs$core$IFn$_invoke$arity$0() : dispose_BANG__33218.call(null, ));
} else {
}

cljs.core.reset_BANG_(game_state_33206,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fps","fps",683533296),(0),new cljs.core.Keyword(null,"universe","universe",2065646361),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"strategy","strategy",-1471631918),new cljs.core.Keyword(null,"passive","passive",252884080),new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751),new cljs.core.Keyword(null,"g","g",1738089905)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null)], null))], null));

cljs.core.reset_BANG_(kb_ref_33207,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(stop_loop_BANG__33208,viewer.game_loop.start_raf_loop_BANG_(tick_BANG__33209));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_){
var temp__5823__auto___33219 = cljs.core.deref(stop_loop_BANG__33208);
if(cljs.core.truth_(temp__5823__auto___33219)){
var stop_33220 = temp__5823__auto___33219;
(stop_33220.cljs$core$IFn$_invoke$arity$0 ? stop_33220.cljs$core$IFn$_invoke$arity$0() : stop_33220.call(null, ));

cljs.core.reset_BANG_(stop_loop_BANG__33208,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_33207);
if(cljs.core.truth_(temp__5823__auto__)){
var map__33204 = temp__5823__auto__;
var map__33204__$1 = cljs.core.__destructure_map(map__33204);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33204__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_33207,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.ship_scenes.js.map
