goog.provide('viewer.ship_scenes');
var speed_32924 = 300.0;
var game_state_32925 = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),100.0,new cljs.core.Keyword(null,"y","y",-1757859776),100.0,new cljs.core.Keyword(null,"fps","fps",683533296),(0)], null));
var kb_ref_32926 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var stop_loop_BANG__32927 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tick_BANG__32928 = (function (dt){
var held = (function (){var G__32916 = cljs.core.deref(kb_ref_32926);
var G__32916__$1 = (((G__32916 == null))?null:new cljs.core.Keyword(null,"held-keys","held-keys",123907055).cljs$core$IFn$_invoke$arity$1(G__32916));
if((G__32916__$1 == null)){
return null;
} else {
return cljs.core.deref(G__32916__$1);
}
})();
var dist = (speed_32924 * dt);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(game_state_32925,(function (p__32917){
var map__32918 = p__32917;
var map__32918__$1 = cljs.core.__destructure_map(map__32918);
var state = map__32918__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32918__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32918__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"fps","fps",683533296),(((dt > (0)))?Math.round((1.0 / dt)):(0))),new cljs.core.Keyword(null,"x","x",2099068185),(function (){var G__32919 = x;
var G__32919__$1 = ((cljs.core.contains_QMARK_(held,"ArrowLeft"))?(G__32919 - dist):G__32919);
if(cljs.core.contains_QMARK_(held,"ArrowRight")){
return (G__32919__$1 + dist);
} else {
return G__32919__$1;
}
})()),new cljs.core.Keyword(null,"y","y",-1757859776),(function (){var G__32920 = y;
var G__32920__$1 = ((cljs.core.contains_QMARK_(held,"ArrowUp"))?(G__32920 - dist):G__32920);
if(cljs.core.contains_QMARK_(held,"ArrowDown")){
return (G__32920__$1 + dist);
} else {
return G__32920__$1;
}
})());
}));
});
portfolio.data.register_scene_BANG_(portfolio.reagent.create_scene(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("viewer.ship-scenes","ship-movement","viewer.ship-scenes/ship-movement",-115209230),new cljs.core.Keyword(null,"line","line",212345235),26,new cljs.core.Keyword(null,"docs","docs",-1974280502),null,new cljs.core.Keyword(null,"component-fn","component-fn",-266012750),(function() { 
var G__32929__delegate = function (state,args){
var map__32921 = cljs.core.deref(state);
var map__32921__$1 = cljs.core.__destructure_map(map__32921);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32921__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32921__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var fps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32921__$1,new cljs.core.Keyword(null,"fps","fps",683533296));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.universe.pixi_universe,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"universe","universe",2065646361),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"strategy","strategy",-1471631918),new cljs.core.Keyword(null,"passive","passive",252884080),new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"ry","ry",-334598563),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"yg","yg",1636711723),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751),new cljs.core.Keyword(null,"g","g",1738089905)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y], null)], null))], null)], null);
};
var G__32929 = function (state,var_args){
var args = null;
if (arguments.length > 1) {
var G__32930__i = 0, G__32930__a = new Array(arguments.length -  1);
while (G__32930__i < G__32930__a.length) {G__32930__a[G__32930__i] = arguments[G__32930__i + 1]; ++G__32930__i;}
  args = new cljs.core.IndexedSeq(G__32930__a,0,null);
} 
return G__32929__delegate.call(this,state,args);};
G__32929.cljs$lang$maxFixedArity = 1;
G__32929.cljs$lang$applyTo = (function (arglist__32931){
var state = cljs.core.first(arglist__32931);
var args = cljs.core.rest(arglist__32931);
return G__32929__delegate(state,args);
});
G__32929.cljs$core$IFn$_invoke$arity$variadic = G__32929__delegate;
return G__32929;
})()
,new cljs.core.Keyword(null,"code","code",1586293142),"(let [{:keys [x y fps]} @state]\n [pixi-universe\n  {:universe\n   (->\n    {}\n    (assoc-in\n     [:tribes :y]\n     {:colour 16755251,\n      :strategy :passive,\n      :production\n      {:primary :y,\n       :secondary-1 :ry,\n       :secondary-2 :yg,\n       :surplus-1 :r,\n       :surplus-2 :g}})\n    (assoc-in [:tribes :y :ships :y-1] {:pos {:x x, :y y}}))}])",new cljs.core.Keyword(null,"params","params",710516235),game_state_32925,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (_){
var temp__5823__auto___32932 = cljs.core.deref(stop_loop_BANG__32927);
if(cljs.core.truth_(temp__5823__auto___32932)){
var stop_32933 = temp__5823__auto___32932;
(stop_32933.cljs$core$IFn$_invoke$arity$0 ? stop_32933.cljs$core$IFn$_invoke$arity$0() : stop_32933.call(null, ));
} else {
}

var temp__5823__auto___32934 = cljs.core.deref(kb_ref_32926);
if(cljs.core.truth_(temp__5823__auto___32934)){
var map__32922_32935 = temp__5823__auto___32934;
var map__32922_32936__$1 = cljs.core.__destructure_map(map__32922_32935);
var dispose_BANG__32937 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32922_32936__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG__32937.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG__32937.cljs$core$IFn$_invoke$arity$0() : dispose_BANG__32937.call(null, ));
} else {
}

cljs.core.reset_BANG_(game_state_32925,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),100.0,new cljs.core.Keyword(null,"y","y",-1757859776),100.0,new cljs.core.Keyword(null,"fps","fps",683533296),(0)], null));

cljs.core.reset_BANG_(kb_ref_32926,viewer.keyboard.create_held_keys.cljs$core$IFn$_invoke$arity$0());

return cljs.core.reset_BANG_(stop_loop_BANG__32927,viewer.game_loop.start_raf_loop_BANG_(tick_BANG__32928));
}),new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (_){
var temp__5823__auto___32938 = cljs.core.deref(stop_loop_BANG__32927);
if(cljs.core.truth_(temp__5823__auto___32938)){
var stop_32939 = temp__5823__auto___32938;
(stop_32939.cljs$core$IFn$_invoke$arity$0 ? stop_32939.cljs$core$IFn$_invoke$arity$0() : stop_32939.call(null, ));

cljs.core.reset_BANG_(stop_loop_BANG__32927,null);
} else {
}

var temp__5823__auto__ = cljs.core.deref(kb_ref_32926);
if(cljs.core.truth_(temp__5823__auto__)){
var map__32923 = temp__5823__auto__;
var map__32923__$1 = cljs.core.__destructure_map(map__32923);
var dispose_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32923__$1,new cljs.core.Keyword(null,"dispose!","dispose!",-2036225024));
(dispose_BANG_.cljs$core$IFn$_invoke$arity$0 ? dispose_BANG_.cljs$core$IFn$_invoke$arity$0() : dispose_BANG_.call(null, ));

return cljs.core.reset_BANG_(kb_ref_32926,null);
} else {
return null;
}
})], null)));

//# sourceMappingURL=viewer.ship_scenes.js.map
