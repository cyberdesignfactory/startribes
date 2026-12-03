goog.provide('game.features.auto_navigation');
game.features.auto_navigation.auto_navigation = (function game$features$auto_navigation$auto_navigation(universe,t){
var _BANG_universe = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(universe);
var seq__35089_36758 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35094_36759 = null;
var count__35095_36760 = (0);
var i__35096_36761 = (0);
while(true){
if((i__35096_36761 < count__35095_36760)){
var vec__36052_36763 = chunk__35094_36759.cljs$core$IIndexed$_nth$arity$2(null, i__35096_36761);
var tribe_id_36764 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36052_36763,(0),null);
var tribe_36765 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36052_36763,(1),null);
var seq__35097_36766 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36765));
var chunk__35098_36767 = null;
var count__35099_36768 = (0);
var i__35100_36769 = (0);
while(true){
if((i__35100_36769 < count__35099_36768)){
var vec__36214_36770 = chunk__35098_36767.cljs$core$IIndexed$_nth$arity$2(null, i__35100_36769);
var ship_id_36771 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36214_36770,(0),null);
var ship_36772 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36214_36770,(1),null);
var ship_pos_36773 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36772,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var target_36774 = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(ship_36772);
var target_pos_36775 = (function (){var G__36226 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36774);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"resource","resource",251898836),G__36226)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"resources","resources",1632806811),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),G__36226)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),G__36226)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36774),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(null,G__36226)){
return null;
} else {
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36226)].join('')));

}
}
}
}
})();
var ship_pos_36776__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36772,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot_36777 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36772,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var blocks_36778 = new cljs.core.Keyword(null,"blocks","blocks",-610462153).cljs$core$IFn$_invoke$arity$1(universe);
var nav_points_36779 = new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe);
var nav_pos_36780 = (((target_pos_36775 == null))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null):target_pos_36775);
var __36781 = (((nav_pos_36780 == null))?cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(universe):null);
var distance_36782 = game.features.shared.distance_from_to(ship_pos_36776__$1,nav_pos_36780);
var rotation_delta_36783 = game.features.shared.rotation_delta_from_to(ship_pos_36776__$1,ship_rot_36777,nav_pos_36780);
var thrust_36784 = (function (){var G__36241 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36774);
var G__36241__$1 = (((G__36241 instanceof cljs.core.Keyword))?G__36241.fqn:null);
switch (G__36241__$1) {
case "ship":
return 1.0;


break;
default:
if((((Math.abs(rotation_delta_36783) > 0.125)) && ((distance_36782 < (160))))){
return 0.0;
} else {
return 1.0;
}

}
})();
var rudder_36785 = (((rotation_delta_36783 < -0.02))?-1.0:(((rotation_delta_36783 > 0.02))?1.0:0.0
));
var fire_pressed_QMARK__36786 = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36774))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36774))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(tribe_id_36764,new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36774))))))) && ((distance_36782 < (800))));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36771,new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null),nav_pos_36780);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36771,new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),thrust_36784);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36771,new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),rudder_36785);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36771,new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"primary","primary",817773892)], null),fire_pressed_QMARK__36786);


var G__36819 = seq__35097_36766;
var G__36820 = chunk__35098_36767;
var G__36821 = count__35099_36768;
var G__36822 = (i__35100_36769 + (1));
seq__35097_36766 = G__36819;
chunk__35098_36767 = G__36820;
count__35099_36768 = G__36821;
i__35100_36769 = G__36822;
continue;
} else {
var temp__5823__auto___36823 = cljs.core.seq(seq__35097_36766);
if(temp__5823__auto___36823){
var seq__35097_36824__$1 = temp__5823__auto___36823;
if(cljs.core.chunked_seq_QMARK_(seq__35097_36824__$1)){
var c__5525__auto___36828 = cljs.core.chunk_first(seq__35097_36824__$1);
var G__36829 = cljs.core.chunk_rest(seq__35097_36824__$1);
var G__36830 = c__5525__auto___36828;
var G__36831 = cljs.core.count(c__5525__auto___36828);
var G__36832 = (0);
seq__35097_36766 = G__36829;
chunk__35098_36767 = G__36830;
count__35099_36768 = G__36831;
i__35100_36769 = G__36832;
continue;
} else {
var vec__36351_36833 = cljs.core.first(seq__35097_36824__$1);
var ship_id_36834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36351_36833,(0),null);
var ship_36835 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36351_36833,(1),null);
var ship_pos_36836 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36835,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var target_36837 = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(ship_36835);
var target_pos_36838 = (function (){var G__36360 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36837);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"resource","resource",251898836),G__36360)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"resources","resources",1632806811),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),G__36360)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),G__36360)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36837),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(null,G__36360)){
return null;
} else {
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36360)].join('')));

}
}
}
}
})();
var ship_pos_36839__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36835,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot_36840 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36835,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var blocks_36841 = new cljs.core.Keyword(null,"blocks","blocks",-610462153).cljs$core$IFn$_invoke$arity$1(universe);
var nav_points_36842 = new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe);
var nav_pos_36843 = (((target_pos_36838 == null))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null):target_pos_36838);
var __36844 = (((nav_pos_36843 == null))?cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(universe):null);
var distance_36845 = game.features.shared.distance_from_to(ship_pos_36839__$1,nav_pos_36843);
var rotation_delta_36846 = game.features.shared.rotation_delta_from_to(ship_pos_36839__$1,ship_rot_36840,nav_pos_36843);
var thrust_36847 = (function (){var G__36394 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36837);
var G__36394__$1 = (((G__36394 instanceof cljs.core.Keyword))?G__36394.fqn:null);
switch (G__36394__$1) {
case "ship":
return 1.0;


break;
default:
if((((Math.abs(rotation_delta_36846) > 0.125)) && ((distance_36845 < (160))))){
return 0.0;
} else {
return 1.0;
}

}
})();
var rudder_36848 = (((rotation_delta_36846 < -0.02))?-1.0:(((rotation_delta_36846 > 0.02))?1.0:0.0
));
var fire_pressed_QMARK__36849 = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36837))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36837))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(tribe_id_36764,new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36837))))))) && ((distance_36845 < (800))));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36834,new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null),nav_pos_36843);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36834,new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),thrust_36847);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36834,new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),rudder_36848);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36764,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36834,new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"primary","primary",817773892)], null),fire_pressed_QMARK__36849);


var G__36890 = cljs.core.next(seq__35097_36824__$1);
var G__36891 = null;
var G__36892 = (0);
var G__36893 = (0);
seq__35097_36766 = G__36890;
chunk__35098_36767 = G__36891;
count__35099_36768 = G__36892;
i__35100_36769 = G__36893;
continue;
}
} else {
}
}
break;
}

var G__36897 = seq__35089_36758;
var G__36898 = chunk__35094_36759;
var G__36899 = count__35095_36760;
var G__36900 = (i__35096_36761 + (1));
seq__35089_36758 = G__36897;
chunk__35094_36759 = G__36898;
count__35095_36760 = G__36899;
i__35096_36761 = G__36900;
continue;
} else {
var temp__5823__auto___36901 = cljs.core.seq(seq__35089_36758);
if(temp__5823__auto___36901){
var seq__35089_36902__$1 = temp__5823__auto___36901;
if(cljs.core.chunked_seq_QMARK_(seq__35089_36902__$1)){
var c__5525__auto___36907 = cljs.core.chunk_first(seq__35089_36902__$1);
var G__36908 = cljs.core.chunk_rest(seq__35089_36902__$1);
var G__36909 = c__5525__auto___36907;
var G__36910 = cljs.core.count(c__5525__auto___36907);
var G__36911 = (0);
seq__35089_36758 = G__36908;
chunk__35094_36759 = G__36909;
count__35095_36760 = G__36910;
i__35096_36761 = G__36911;
continue;
} else {
var vec__36411_36912 = cljs.core.first(seq__35089_36902__$1);
var tribe_id_36913 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36411_36912,(0),null);
var tribe_36914 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36411_36912,(1),null);
var seq__35090_36915 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36914));
var chunk__35091_36916 = null;
var count__35092_36917 = (0);
var i__35093_36918 = (0);
while(true){
if((i__35093_36918 < count__35092_36917)){
var vec__36666_36919 = chunk__35091_36916.cljs$core$IIndexed$_nth$arity$2(null, i__35093_36918);
var ship_id_36920 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36666_36919,(0),null);
var ship_36921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36666_36919,(1),null);
var ship_pos_36925 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36921,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var target_36926 = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(ship_36921);
var target_pos_36927 = (function (){var G__36672 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36926);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"resource","resource",251898836),G__36672)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"resources","resources",1632806811),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),G__36672)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),G__36672)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_36926),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(null,G__36672)){
return null;
} else {
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36672)].join('')));

}
}
}
}
})();
var ship_pos_36928__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36921,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot_36929 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_36921,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var blocks_36930 = new cljs.core.Keyword(null,"blocks","blocks",-610462153).cljs$core$IFn$_invoke$arity$1(universe);
var nav_points_36931 = new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe);
var nav_pos_36932 = (((target_pos_36927 == null))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null):target_pos_36927);
var __36933 = (((nav_pos_36932 == null))?cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(universe):null);
var distance_36934 = game.features.shared.distance_from_to(ship_pos_36928__$1,nav_pos_36932);
var rotation_delta_36935 = game.features.shared.rotation_delta_from_to(ship_pos_36928__$1,ship_rot_36929,nav_pos_36932);
var thrust_36936 = (function (){var G__36682 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36926);
var G__36682__$1 = (((G__36682 instanceof cljs.core.Keyword))?G__36682.fqn:null);
switch (G__36682__$1) {
case "ship":
return 1.0;


break;
default:
if((((Math.abs(rotation_delta_36935) > 0.125)) && ((distance_36934 < (160))))){
return 0.0;
} else {
return 1.0;
}

}
})();
var rudder_36937 = (((rotation_delta_36935 < -0.02))?-1.0:(((rotation_delta_36935 > 0.02))?1.0:0.0
));
var fire_pressed_QMARK__36938 = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36926))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_36926))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(tribe_id_36913,new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_36926))))))) && ((distance_36934 < (800))));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36920,new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null),nav_pos_36932);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36920,new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),thrust_36936);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36920,new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),rudder_36937);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36920,new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"primary","primary",817773892)], null),fire_pressed_QMARK__36938);


var G__36991 = seq__35090_36915;
var G__36992 = chunk__35091_36916;
var G__36993 = count__35092_36917;
var G__36994 = (i__35093_36918 + (1));
seq__35090_36915 = G__36991;
chunk__35091_36916 = G__36992;
count__35092_36917 = G__36993;
i__35093_36918 = G__36994;
continue;
} else {
var temp__5823__auto___36998__$1 = cljs.core.seq(seq__35090_36915);
if(temp__5823__auto___36998__$1){
var seq__35090_37000__$1 = temp__5823__auto___36998__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35090_37000__$1)){
var c__5525__auto___37001 = cljs.core.chunk_first(seq__35090_37000__$1);
var G__37006 = cljs.core.chunk_rest(seq__35090_37000__$1);
var G__37007 = c__5525__auto___37001;
var G__37008 = cljs.core.count(c__5525__auto___37001);
var G__37009 = (0);
seq__35090_36915 = G__37006;
chunk__35091_36916 = G__37007;
count__35092_36917 = G__37008;
i__35093_36918 = G__37009;
continue;
} else {
var vec__36711_37016 = cljs.core.first(seq__35090_37000__$1);
var ship_id_37017 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36711_37016,(0),null);
var ship_37018 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36711_37016,(1),null);
var ship_pos_37022 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37018,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var target_37023 = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(ship_37018);
var target_pos_37024 = (function (){var G__36717 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_37023);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"resource","resource",251898836),G__36717)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"resources","resources",1632806811),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),G__36717)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),G__36717)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target_37023),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(null,G__36717)){
return null;
} else {
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36717)].join('')));

}
}
}
}
})();
var ship_pos_37025__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37018,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot_37026 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37018,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var blocks_37027 = new cljs.core.Keyword(null,"blocks","blocks",-610462153).cljs$core$IFn$_invoke$arity$1(universe);
var nav_points_37028 = new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe);
var nav_pos_37029 = (((target_pos_37024 == null))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null):target_pos_37024);
var __37030 = (((nav_pos_37029 == null))?cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(universe):null);
var distance_37031 = game.features.shared.distance_from_to(ship_pos_37025__$1,nav_pos_37029);
var rotation_delta_37032 = game.features.shared.rotation_delta_from_to(ship_pos_37025__$1,ship_rot_37026,nav_pos_37029);
var thrust_37033 = (function (){var G__36724 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_37023);
var G__36724__$1 = (((G__36724 instanceof cljs.core.Keyword))?G__36724.fqn:null);
switch (G__36724__$1) {
case "ship":
return 1.0;


break;
default:
if((((Math.abs(rotation_delta_37032) > 0.125)) && ((distance_37031 < (160))))){
return 0.0;
} else {
return 1.0;
}

}
})();
var rudder_37034 = (((rotation_delta_37032 < -0.02))?-1.0:(((rotation_delta_37032 > 0.02))?1.0:0.0
));
var fire_pressed_QMARK__37035 = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_37023))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(target_37023))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(tribe_id_36913,new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(target_37023))))))) && ((distance_37031 < (800))));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_37017,new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null),nav_pos_37029);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_37017,new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),thrust_37033);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_37017,new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),rudder_37034);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36913,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_37017,new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"primary","primary",817773892)], null),fire_pressed_QMARK__37035);


var G__37086 = cljs.core.next(seq__35090_37000__$1);
var G__37087 = null;
var G__37088 = (0);
var G__37089 = (0);
seq__35090_36915 = G__37086;
chunk__35091_36916 = G__37087;
count__35092_36917 = G__37088;
i__35093_36918 = G__37089;
continue;
}
} else {
}
}
break;
}

var G__37090 = cljs.core.next(seq__35089_36902__$1);
var G__37091 = null;
var G__37092 = (0);
var G__37093 = (0);
seq__35089_36758 = G__37090;
chunk__35094_36759 = G__37091;
count__35095_36760 = G__37092;
i__35096_36761 = G__37093;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_universe);
});

//# sourceMappingURL=game.features.auto_navigation.js.map
