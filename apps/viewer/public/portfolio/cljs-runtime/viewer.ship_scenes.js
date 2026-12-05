goog.provide('viewer.ship_scenes');
viewer.ship_scenes.game = (function viewer$ship_scenes$game(world,p__32851,dt){
var map__32852 = p__32851;
var map__32852__$1 = cljs.core.__destructure_map(map__32852);
var thrust = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32852__$1,new cljs.core.Keyword(null,"thrust","thrust",651754168));
var rudder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32852__$1,new cljs.core.Keyword(null,"rudder","rudder",1071257290));
return game.features.ship_flight.ship_flight_feature(cljs.core.assoc_in(cljs.core.assoc_in(world,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),thrust),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),rudder),(10));
});
var speed_32861 = 300.0;
var initial_game_state_32862 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fps","fps",683533296),(0),new cljs.core.Keyword(null,"universe","universe",2065646361),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"strategy","strategy",-1471631918),new cljs.core.Keyword(null,"passive","passive",252884080),new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751),new cljs.core.Keyword(null,"g","g",1738089905)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null)], null))], null);
var game_state_32863 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(initial_game_state_32862);
var kb_ref_32864 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var stop_loop_BANG__32865 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__32866 = (function (dt){
var held = (function (){var G__32853 = cljs.core.deref(kb_ref_32864);
var G__32853__$1 = (((G__32853 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__32853));
if((G__32853__$1 == null)){
return null;
} else {
return cljs.core.deref(G__32853__$1);
}
})();
var dist = (speed_32861 * dt);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_32863,(function (p__32854){
var map__32855 = p__32854;
var map__32855__$1 = cljs.core.__destructure_map(map__32855);
var state = map__32855__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32855__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32855__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var controls = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"thrust","thrust",651754168),(function (){var G__32856 = 0.0;
var G__32856__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__32856 + 1.0):G__32856);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__32856__$1 - 1.0);
} else {
return G__32856__$1;
}
})(),new cljs.core.Keyword(null,"rudder","rudder",1071257290),(function (){var G__32857 = 0.0;
var G__32857__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__32857 - 1.0):G__32857);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__32857__$1 + 1.0);
} else {
return G__32857__$1;
}
})()], null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"fps","fps",683533296),(((dt > (0)))?Math.round((1.0 / dt)):(0))),new cljs.core.Keyword(null,"universe","universe",2065646361),viewer.ship_scenes.game,controls,dt);
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.ship-scenes","ship-movement","viewer.ship-scenes/ship-movement",-115209230),new cljs.core.Keyword(null,"line","line",212345235),86,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__32867__delegate = function (state,args){
var map__32858 = cljs.core.deref(state);
var map__32858__$1 = cljs.core.__destructure_map(map__32858);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32858__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32858__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var fps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32858__$1,new cljs.core.Keyword(null,"fps","fps",683533296));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.universe.pixi_universe,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"universe","universe",2065646361),new cljs.core.Keyword(null,"universe","universe",2065646361).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(game_state_32863))], null)], null);
};
var G__32867 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__32868__i = 0, G__32868__a = new Array(arguments.length -  1);
while (G__32868__i < G__32868__a.length) {G__32868__a[G__32868__i] = arguments[G__32868__i + 1]; ++G__32868__i;}
  args = new cljs.core.IndexedSeq(G__32868__a,0,null);
} 
return G__32867__delegate.call(this,state,args);};
G__32867.cljs$lang$maxFixedArity = 1;
G__32867.cljs$lang$applyTo = (function (arglist__32869){
var state = cljs.core.first(arglist__32869);
var args = cljs.core.rest(arglist__32869);
return G__32867__delegate(state,args);
});
G__32867.cljs$core$IFn$_invoke$arity$variadic = G__32867__delegate;
return G__32867;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y fps]} @state]\n [pixi-universe {:universe (:universe @game-state)}])",new cljs.core.Keyword(null,"params","params",710516235),game_state_32863,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_){
var temp__5823__auto___32870 = cljs.core.deref(stop_loop_BANG__32865);
if(cljs.core.truth_(temp__5823__auto___32870)){
var stop_32871 = temp__5823__auto___32870;
(stop_32871.cljs$core$IFn$_invoke$arity$0 ? stop_32871.cljs$core$IFn$_invoke$arity$0() : stop_32871.call(null, ));
} else {
}

var temp__5823__auto___32872 = cljs.core.deref(kb_ref_32864);
if(cljs.core.truth_(temp__5823__auto___32872)){
var map__32859_32873 = temp__5823__auto___32872;
var map__32859_32874__$1 = cljs.core.__destructure_map(map__32859_32873);
var dispose_BANG__32875 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32859_32874__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG__32875.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG__32875.cljs$core$IFn$_invoke$arity$0() : dispose_BANG__32875.call(null, ));
} else {
}

cljs.core.reset_BANG_(game_state_32863,initial_game_state_32862);

cljs.core.reset_BANG_(kb_ref_32864,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(stop_loop_BANG__32865,viewer.game_loop.start_raf_loop_BANG_(tick_BANG__32866));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_){
var temp__5823__auto___32876 = cljs.core.deref(stop_loop_BANG__32865);
if(cljs.core.truth_(temp__5823__auto___32876)){
var stop_32877 = temp__5823__auto___32876;
(stop_32877.cljs$core$IFn$_invoke$arity$0 ? stop_32877.cljs$core$IFn$_invoke$arity$0() : stop_32877.call(null, ));

cljs.core.reset_BANG_(stop_loop_BANG__32865,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_32864);
if(cljs.core.truth_(temp__5823__auto__)){
var map__32860 = temp__5823__auto__;
var map__32860__$1 = cljs.core.__destructure_map(map__32860);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32860__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_32864,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.ship_scenes.js.map
