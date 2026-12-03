goog.provide('viewer.missions.m_5');
viewer.missions.m_5.long_str = (function viewer$missions$m_5$long_str(var_args){
var args__5732__auto__ = [];
var len__5726__auto___35021 = arguments.length;
var i__5727__auto___35022 = (0);
while(true){
if((i__5727__auto___35022 < len__5726__auto___35021)){
args__5732__auto__.push((arguments[i__5727__auto___35022]));

var G__35023 = (i__5727__auto___35022 + (1));
i__5727__auto___35022 = G__35023;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return viewer.missions.m_5.long_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(viewer.missions.m_5.long_str.cljs$core$IFn$_invoke$arity$variadic = (function (strings){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",strings);
}));

(viewer.missions.m_5.long_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(viewer.missions.m_5.long_str.cljs$lang$applyTo = (function (seq34896){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq34896));
}));

viewer.missions.m_5.mission_5 = (function viewer$missions$m_5$mission_5(){
var y_action_fn = (function (world,tribe_id,id){
var ship = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"ships","ships",-875113158),id], null));
var y_inv = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0));
if((cljs.core.count(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"ships","ships",-875113158)], null))) > (0))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Attack",new cljs.core.Keyword(null,"description","description",-1428560544),"Attack red ship",new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"attack-ship","attack-ship",1760330985),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"r","r",-471384190)], null);
} else {
if((y_inv < (10))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Collect",new cljs.core.Keyword(null,"description","description",-1428560544),["Collect ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(((10) - y_inv))," Y resource"].join(''),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"collect-resource","collect-resource",-523807979),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"y","y",-1757859776)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),"Deliver",new cljs.core.Keyword(null,"description","description",-1428560544),"Deliver to primary base",new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"visit-base","visit-base",-1721640974),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),tribe_id,new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"primary","primary",817773892)], null);

}
}
});
var y_ship = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(600),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null),new cljs.core.Keyword(null,"rot","rot",757545242),0.5,new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bullet","bullet",726988937)], null),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525)], null)], null),new cljs.core.Keyword(null,"action-fn","action-fn",1914929011),y_action_fn], null);
var initial_world = cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(worlds.boxes.simple_boxes_world(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),(0)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(900),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),y_ship),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"r-1","r-1",697646635)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-2400),new cljs.core.Keyword(null,"y","y",-1757859776),(900)], null),new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bullet","bullet",726988937)], null),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525)], null)], null),new cljs.core.Keyword(null,"target","target",253001721),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"r-2","r-2",-41525227)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-1600),new cljs.core.Keyword(null,"y","y",-1757859776),(900)], null),new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bullet","bullet",726988937)], null),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525)], null)], null),new cljs.core.Keyword(null,"target","target",253001721),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null)], null));
var success_fn = (function (world){
return (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)) >= (10));
});
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"title","title",636505583),"Gather Resources Under Fire",new cljs.core.Keyword(null,"description","description",-1428560544),viewer.missions.m_5.long_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["We desperately need RY for our operations.","However there are hostile Red ships around where it can be collected.","The Green and Blue tribes are peaceful, so try not to engage with them unless they attack.","We need ten units or production stops, and time is running short."], 0)),new cljs.core.Keyword(null,"requires","requires",-1201390927),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"time-limit","time-limit",1828903994),(60),new cljs.core.Keyword(null,"initial-world","initial-world",-1594518188),initial_world,new cljs.core.Keyword(null,"success-fn","success-fn",-506864067),success_fn], null);
});

//# sourceMappingURL=viewer.missions.m_5.js.map
