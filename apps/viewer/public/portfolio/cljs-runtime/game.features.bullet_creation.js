goog.provide('game.features.bullet_creation');
game.features.bullet_creation.bullet_creation = (function game$features$bullet_creation$bullet_creation(world,t){
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(world);
var bullet_interval = (400);
var seq__35308_37852 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__35321_37853 = null;
var count__35322_37854 = (0);
var i__35323_37855 = (0);
while(true){
if((i__35323_37855 < count__35322_37854)){
var vec__37036_37859 = chunk__35321_37853.cljs$core$IIndexed$_nth$arity$2(null, i__35323_37855);
var tribe_id_37860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37036_37859,(0),null);
var tribe_37861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37036_37859,(1),null);
var seq__35324_37862 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_37861));
var chunk__35329_37863 = null;
var count__35330_37864 = (0);
var i__35331_37865 = (0);
while(true){
if((i__35331_37865 < count__35330_37864)){
var vec__37289_37866 = chunk__35329_37863.cljs$core$IIndexed$_nth$arity$2(null, i__35331_37865);
var ship_id_37867 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37289_37866,(0),null);
var ship_37868 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37289_37866,(1),null);
var seq__35332_37869 = cljs.core.seq(new cljs.core.Keyword(null,"weapons","weapons",-1983639898).cljs$core$IFn$_invoke$arity$1(ship_37868));
var chunk__35333_37870 = null;
var count__35334_37871 = (0);
var i__35335_37872 = (0);
while(true){
if((i__35335_37872 < count__35334_37871)){
var vec__37339_37873 = chunk__35333_37870.cljs$core$IIndexed$_nth$arity$2(null, i__35335_37872);
var weapon_id_37874 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37339_37873,(0),null);
var weapon_37875 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37339_37873,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37868,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_37874], null)))){
var time_last_bullet_fired_37883 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_37874);
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_37861))))));
var first_bullet_t_37884 = (((time_last_bullet_fired_37883 == null))?t:(time_last_bullet_fired_37883 + bullet_interval));
var _BANG_t_fire_37885 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_37884);
while(true){
if((cljs.core.deref(_BANG_t_fire_37885) <= t)){
var bullet_id_37892 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_37893 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_37874))?360.0:0.0);
var bullet_37894 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_37885),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_37868),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_37868),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_37893,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_37867,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_37874], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37860,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_37892], null),bullet_37894);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_37885,((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37883,first_bullet_t_37884,_BANG_t_fire_37885,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37883,first_bullet_t_37884,_BANG_t_fire_37885,vec__37339_37873,weapon_id_37874,weapon_37875,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__37903 = seq__35332_37869;
var G__37904 = chunk__35333_37870;
var G__37905 = count__35334_37871;
var G__37906 = (i__35335_37872 + (1));
seq__35332_37869 = G__37903;
chunk__35333_37870 = G__37904;
count__35334_37871 = G__37905;
i__35335_37872 = G__37906;
continue;
} else {
var temp__5823__auto___37907 = cljs.core.seq(seq__35332_37869);
if(temp__5823__auto___37907){
var seq__35332_37908__$1 = temp__5823__auto___37907;
if(cljs.core.chunked_seq_QMARK_(seq__35332_37908__$1)){
var c__5525__auto___37909 = cljs.core.chunk_first(seq__35332_37908__$1);
var G__37910 = cljs.core.chunk_rest(seq__35332_37908__$1);
var G__37911 = c__5525__auto___37909;
var G__37912 = cljs.core.count(c__5525__auto___37909);
var G__37913 = (0);
seq__35332_37869 = G__37910;
chunk__35333_37870 = G__37911;
count__35334_37871 = G__37912;
i__35335_37872 = G__37913;
continue;
} else {
var vec__37358_37914 = cljs.core.first(seq__35332_37908__$1);
var weapon_id_37915 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37358_37914,(0),null);
var weapon_37916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37358_37914,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37868,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_37915], null)))){
var time_last_bullet_fired_37917 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_37915);
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_37861))))));
var first_bullet_t_37918 = (((time_last_bullet_fired_37917 == null))?t:(time_last_bullet_fired_37917 + bullet_interval));
var _BANG_t_fire_37919 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_37918);
while(true){
if((cljs.core.deref(_BANG_t_fire_37919) <= t)){
var bullet_id_37920 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_37921 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_37915))?360.0:0.0);
var bullet_37922 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_37919),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_37868),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_37868),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_37921,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_37867,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_37915], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37860,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_37920], null),bullet_37922);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_37919,((function (seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37917,first_bullet_t_37918,_BANG_t_fire_37919,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35332_37869,chunk__35333_37870,count__35334_37871,i__35335_37872,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37917,first_bullet_t_37918,_BANG_t_fire_37919,vec__37358_37914,weapon_id_37915,weapon_37916,seq__35332_37908__$1,temp__5823__auto___37907,vec__37289_37866,ship_id_37867,ship_37868,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__37943 = cljs.core.next(seq__35332_37908__$1);
var G__37944 = null;
var G__37945 = (0);
var G__37946 = (0);
seq__35332_37869 = G__37943;
chunk__35333_37870 = G__37944;
count__35334_37871 = G__37945;
i__35335_37872 = G__37946;
continue;
}
} else {
}
}
break;
}

var G__37950 = seq__35324_37862;
var G__37951 = chunk__35329_37863;
var G__37952 = count__35330_37864;
var G__37953 = (i__35331_37865 + (1));
seq__35324_37862 = G__37950;
chunk__35329_37863 = G__37951;
count__35330_37864 = G__37952;
i__35331_37865 = G__37953;
continue;
} else {
var temp__5823__auto___37954 = cljs.core.seq(seq__35324_37862);
if(temp__5823__auto___37954){
var seq__35324_37955__$1 = temp__5823__auto___37954;
if(cljs.core.chunked_seq_QMARK_(seq__35324_37955__$1)){
var c__5525__auto___37956 = cljs.core.chunk_first(seq__35324_37955__$1);
var G__37957 = cljs.core.chunk_rest(seq__35324_37955__$1);
var G__37958 = c__5525__auto___37956;
var G__37959 = cljs.core.count(c__5525__auto___37956);
var G__37960 = (0);
seq__35324_37862 = G__37957;
chunk__35329_37863 = G__37958;
count__35330_37864 = G__37959;
i__35331_37865 = G__37960;
continue;
} else {
var vec__37382_37961 = cljs.core.first(seq__35324_37955__$1);
var ship_id_37962 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37382_37961,(0),null);
var ship_37963 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37382_37961,(1),null);
var seq__35325_37965 = cljs.core.seq(new cljs.core.Keyword(null,"weapons","weapons",-1983639898).cljs$core$IFn$_invoke$arity$1(ship_37963));
var chunk__35326_37966 = null;
var count__35327_37967 = (0);
var i__35328_37968 = (0);
while(true){
if((i__35328_37968 < count__35327_37967)){
var vec__37439_37969 = chunk__35326_37966.cljs$core$IIndexed$_nth$arity$2(null, i__35328_37968);
var weapon_id_37970 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37439_37969,(0),null);
var weapon_37971 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37439_37969,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37963,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_37970], null)))){
var time_last_bullet_fired_37972 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_37970);
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_37861))))));
var first_bullet_t_37973 = (((time_last_bullet_fired_37972 == null))?t:(time_last_bullet_fired_37972 + bullet_interval));
var _BANG_t_fire_37974 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_37973);
while(true){
if((cljs.core.deref(_BANG_t_fire_37974) <= t)){
var bullet_id_37975 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_37976 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_37970))?360.0:0.0);
var bullet_37977 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_37974),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_37963),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_37963),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_37976,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_37962,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_37970], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37860,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_37975], null),bullet_37977);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_37974,((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37972,first_bullet_t_37973,_BANG_t_fire_37974,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_37972,first_bullet_t_37973,_BANG_t_fire_37974,vec__37439_37969,weapon_id_37970,weapon_37971,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__37988 = seq__35325_37965;
var G__37989 = chunk__35326_37966;
var G__37990 = count__35327_37967;
var G__37991 = (i__35328_37968 + (1));
seq__35325_37965 = G__37988;
chunk__35326_37966 = G__37989;
count__35327_37967 = G__37990;
i__35328_37968 = G__37991;
continue;
} else {
var temp__5823__auto___37995__$1 = cljs.core.seq(seq__35325_37965);
if(temp__5823__auto___37995__$1){
var seq__35325_37996__$1 = temp__5823__auto___37995__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35325_37996__$1)){
var c__5525__auto___38001 = cljs.core.chunk_first(seq__35325_37996__$1);
var G__38002 = cljs.core.chunk_rest(seq__35325_37996__$1);
var G__38003 = c__5525__auto___38001;
var G__38004 = cljs.core.count(c__5525__auto___38001);
var G__38005 = (0);
seq__35325_37965 = G__38002;
chunk__35326_37966 = G__38003;
count__35327_37967 = G__38004;
i__35328_37968 = G__38005;
continue;
} else {
var vec__37459_38006 = cljs.core.first(seq__35325_37996__$1);
var weapon_id_38007 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37459_38006,(0),null);
var weapon_38008 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37459_38006,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_37963,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_38007], null)))){
var time_last_bullet_fired_38009 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_38007);
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_37861))))));
var first_bullet_t_38010 = (((time_last_bullet_fired_38009 == null))?t:(time_last_bullet_fired_38009 + bullet_interval));
var _BANG_t_fire_38011 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_38010);
while(true){
if((cljs.core.deref(_BANG_t_fire_38011) <= t)){
var bullet_id_38023 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_38024 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_38007))?360.0:0.0);
var bullet_38025 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_38011),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_37963),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_37963),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_38024,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_37962,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_38007], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37860,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_38023], null),bullet_38025);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_38011,((function (seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38009,first_bullet_t_38010,_BANG_t_fire_38011,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35325_37965,chunk__35326_37966,count__35327_37967,i__35328_37968,seq__35324_37862,chunk__35329_37863,count__35330_37864,i__35331_37865,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38009,first_bullet_t_38010,_BANG_t_fire_38011,vec__37459_38006,weapon_id_38007,weapon_38008,seq__35325_37996__$1,temp__5823__auto___37995__$1,vec__37382_37961,ship_id_37962,ship_37963,seq__35324_37955__$1,temp__5823__auto___37954,vec__37036_37859,tribe_id_37860,tribe_37861,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__38047 = cljs.core.next(seq__35325_37996__$1);
var G__38048 = null;
var G__38049 = (0);
var G__38050 = (0);
seq__35325_37965 = G__38047;
chunk__35326_37966 = G__38048;
count__35327_37967 = G__38049;
i__35328_37968 = G__38050;
continue;
}
} else {
}
}
break;
}

var G__38055 = cljs.core.next(seq__35324_37955__$1);
var G__38056 = null;
var G__38057 = (0);
var G__38058 = (0);
seq__35324_37862 = G__38055;
chunk__35329_37863 = G__38056;
count__35330_37864 = G__38057;
i__35331_37865 = G__38058;
continue;
}
} else {
}
}
break;
}

var G__38066 = seq__35308_37852;
var G__38067 = chunk__35321_37853;
var G__38068 = count__35322_37854;
var G__38069 = (i__35323_37855 + (1));
seq__35308_37852 = G__38066;
chunk__35321_37853 = G__38067;
count__35322_37854 = G__38068;
i__35323_37855 = G__38069;
continue;
} else {
var temp__5823__auto___38074 = cljs.core.seq(seq__35308_37852);
if(temp__5823__auto___38074){
var seq__35308_38078__$1 = temp__5823__auto___38074;
if(cljs.core.chunked_seq_QMARK_(seq__35308_38078__$1)){
var c__5525__auto___38079 = cljs.core.chunk_first(seq__35308_38078__$1);
var G__38080 = cljs.core.chunk_rest(seq__35308_38078__$1);
var G__38081 = c__5525__auto___38079;
var G__38082 = cljs.core.count(c__5525__auto___38079);
var G__38083 = (0);
seq__35308_37852 = G__38080;
chunk__35321_37853 = G__38081;
count__35322_37854 = G__38082;
i__35323_37855 = G__38083;
continue;
} else {
var vec__37479_38084 = cljs.core.first(seq__35308_38078__$1);
var tribe_id_38085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37479_38084,(0),null);
var tribe_38086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37479_38084,(1),null);
var seq__35309_38094 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_38086));
var chunk__35314_38095 = null;
var count__35315_38096 = (0);
var i__35316_38097 = (0);
while(true){
if((i__35316_38097 < count__35315_38096)){
var vec__37655_38102 = chunk__35314_38095.cljs$core$IIndexed$_nth$arity$2(null, i__35316_38097);
var ship_id_38103 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37655_38102,(0),null);
var ship_38104 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37655_38102,(1),null);
var seq__35317_38106 = cljs.core.seq(new cljs.core.Keyword(null,"weapons","weapons",-1983639898).cljs$core$IFn$_invoke$arity$1(ship_38104));
var chunk__35318_38107 = null;
var count__35319_38108 = (0);
var i__35320_38109 = (0);
while(true){
if((i__35320_38109 < count__35319_38108)){
var vec__37702_38113 = chunk__35318_38107.cljs$core$IIndexed$_nth$arity$2(null, i__35320_38109);
var weapon_id_38114 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37702_38113,(0),null);
var weapon_38115 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37702_38113,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38104,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_38114], null)))){
var time_last_bullet_fired_38116 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_38114);
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_38086))))));
var first_bullet_t_38117 = (((time_last_bullet_fired_38116 == null))?t:(time_last_bullet_fired_38116 + bullet_interval));
var _BANG_t_fire_38118 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_38117);
while(true){
if((cljs.core.deref(_BANG_t_fire_38118) <= t)){
var bullet_id_38130 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_38131 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_38114))?360.0:0.0);
var bullet_38132 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_38118),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38104),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_38104),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_38131,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_38103,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_38114], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38085,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_38130], null),bullet_38132);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_38118,((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38116,first_bullet_t_38117,_BANG_t_fire_38118,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38116,first_bullet_t_38117,_BANG_t_fire_38118,vec__37702_38113,weapon_id_38114,weapon_38115,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__38168 = seq__35317_38106;
var G__38169 = chunk__35318_38107;
var G__38170 = count__35319_38108;
var G__38171 = (i__35320_38109 + (1));
seq__35317_38106 = G__38168;
chunk__35318_38107 = G__38169;
count__35319_38108 = G__38170;
i__35320_38109 = G__38171;
continue;
} else {
var temp__5823__auto___38173__$1 = cljs.core.seq(seq__35317_38106);
if(temp__5823__auto___38173__$1){
var seq__35317_38174__$1 = temp__5823__auto___38173__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35317_38174__$1)){
var c__5525__auto___38175 = cljs.core.chunk_first(seq__35317_38174__$1);
var G__38176 = cljs.core.chunk_rest(seq__35317_38174__$1);
var G__38177 = c__5525__auto___38175;
var G__38178 = cljs.core.count(c__5525__auto___38175);
var G__38179 = (0);
seq__35317_38106 = G__38176;
chunk__35318_38107 = G__38177;
count__35319_38108 = G__38178;
i__35320_38109 = G__38179;
continue;
} else {
var vec__37720_38185 = cljs.core.first(seq__35317_38174__$1);
var weapon_id_38186 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37720_38185,(0),null);
var weapon_38187 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37720_38185,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38104,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_38186], null)))){
var time_last_bullet_fired_38198 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_38186);
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_38086))))));
var first_bullet_t_38199 = (((time_last_bullet_fired_38198 == null))?t:(time_last_bullet_fired_38198 + bullet_interval));
var _BANG_t_fire_38200 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_38199);
while(true){
if((cljs.core.deref(_BANG_t_fire_38200) <= t)){
var bullet_id_38204 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_38205 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_38186))?360.0:0.0);
var bullet_38206 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_38200),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38104),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_38104),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_38205,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_38103,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_38186], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38085,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_38204], null),bullet_38206);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_38200,((function (seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38198,first_bullet_t_38199,_BANG_t_fire_38200,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35317_38106,chunk__35318_38107,count__35319_38108,i__35320_38109,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38198,first_bullet_t_38199,_BANG_t_fire_38200,vec__37720_38185,weapon_id_38186,weapon_38187,seq__35317_38174__$1,temp__5823__auto___38173__$1,vec__37655_38102,ship_id_38103,ship_38104,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__38214 = cljs.core.next(seq__35317_38174__$1);
var G__38215 = null;
var G__38216 = (0);
var G__38217 = (0);
seq__35317_38106 = G__38214;
chunk__35318_38107 = G__38215;
count__35319_38108 = G__38216;
i__35320_38109 = G__38217;
continue;
}
} else {
}
}
break;
}

var G__38222 = seq__35309_38094;
var G__38223 = chunk__35314_38095;
var G__38224 = count__35315_38096;
var G__38225 = (i__35316_38097 + (1));
seq__35309_38094 = G__38222;
chunk__35314_38095 = G__38223;
count__35315_38096 = G__38224;
i__35316_38097 = G__38225;
continue;
} else {
var temp__5823__auto___38227__$1 = cljs.core.seq(seq__35309_38094);
if(temp__5823__auto___38227__$1){
var seq__35309_38230__$1 = temp__5823__auto___38227__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35309_38230__$1)){
var c__5525__auto___38235 = cljs.core.chunk_first(seq__35309_38230__$1);
var G__38242 = cljs.core.chunk_rest(seq__35309_38230__$1);
var G__38243 = c__5525__auto___38235;
var G__38244 = cljs.core.count(c__5525__auto___38235);
var G__38245 = (0);
seq__35309_38094 = G__38242;
chunk__35314_38095 = G__38243;
count__35315_38096 = G__38244;
i__35316_38097 = G__38245;
continue;
} else {
var vec__37750_38256 = cljs.core.first(seq__35309_38230__$1);
var ship_id_38257 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37750_38256,(0),null);
var ship_38258 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37750_38256,(1),null);
var seq__35310_38263 = cljs.core.seq(new cljs.core.Keyword(null,"weapons","weapons",-1983639898).cljs$core$IFn$_invoke$arity$1(ship_38258));
var chunk__35311_38264 = null;
var count__35312_38265 = (0);
var i__35313_38266 = (0);
while(true){
if((i__35313_38266 < count__35312_38265)){
var vec__37806_38280 = chunk__35311_38264.cljs$core$IIndexed$_nth$arity$2(null, i__35313_38266);
var weapon_id_38281 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37806_38280,(0),null);
var weapon_38282 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37806_38280,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38258,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_38281], null)))){
var time_last_bullet_fired_38287 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_38281);
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_38086))))));
var first_bullet_t_38288 = (((time_last_bullet_fired_38287 == null))?t:(time_last_bullet_fired_38287 + bullet_interval));
var _BANG_t_fire_38290 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_38288);
while(true){
if((cljs.core.deref(_BANG_t_fire_38290) <= t)){
var bullet_id_38308 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_38309 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_38281))?360.0:0.0);
var bullet_38310 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_38290),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38258),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_38258),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_38309,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_38257,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_38281], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38085,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_38308], null),bullet_38310);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_38290,((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38287,first_bullet_t_38288,_BANG_t_fire_38290,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38287,first_bullet_t_38288,_BANG_t_fire_38290,vec__37806_38280,weapon_id_38281,weapon_38282,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__38322 = seq__35310_38263;
var G__38323 = chunk__35311_38264;
var G__38324 = count__35312_38265;
var G__38325 = (i__35313_38266 + (1));
seq__35310_38263 = G__38322;
chunk__35311_38264 = G__38323;
count__35312_38265 = G__38324;
i__35313_38266 = G__38325;
continue;
} else {
var temp__5823__auto___38326__$2 = cljs.core.seq(seq__35310_38263);
if(temp__5823__auto___38326__$2){
var seq__35310_38328__$1 = temp__5823__auto___38326__$2;
if(cljs.core.chunked_seq_QMARK_(seq__35310_38328__$1)){
var c__5525__auto___38331 = cljs.core.chunk_first(seq__35310_38328__$1);
var G__38335 = cljs.core.chunk_rest(seq__35310_38328__$1);
var G__38336 = c__5525__auto___38331;
var G__38337 = cljs.core.count(c__5525__auto___38331);
var G__38338 = (0);
seq__35310_38263 = G__38335;
chunk__35311_38264 = G__38336;
count__35312_38265 = G__38337;
i__35313_38266 = G__38338;
continue;
} else {
var vec__37831_38343 = cljs.core.first(seq__35310_38328__$1);
var weapon_id_38344 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37831_38343,(0),null);
var weapon_38345 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37831_38343,(1),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38258,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fbs","fbs",-1138672187),weapon_id_38344], null)))){
var time_last_bullet_fired_38358 = cljs.core.last(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__35279_SHARP_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null));
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35281_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016).cljs$core$IFn$_invoke$arity$1(p1__35281_SHARP_),weapon_id_38344);
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
,cljs.core.vals(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_38086))))));
var first_bullet_t_38359 = (((time_last_bullet_fired_38358 == null))?t:(time_last_bullet_fired_38358 + bullet_interval));
var _BANG_t_fire_38361 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(first_bullet_t_38359);
while(true){
if((cljs.core.deref(_BANG_t_fire_38361) <= t)){
var bullet_id_38379 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["bullet-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join(''));
var vel_38380 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"primary","primary",817773892),weapon_id_38344))?360.0:0.0);
var bullet_38381 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"t","t",-1397832519),cljs.core.deref(_BANG_t_fire_38361),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38258),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(ship_38258),new cljs.core.Keyword(null,"vel","vel",-110770822),vel_38380,new cljs.core.Keyword(null,"ship-id","ship-id",-1223503294),ship_id_38257,new cljs.core.Keyword(null,"weapon-id","weapon-id",1078950016),weapon_id_38344], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38085,new cljs.core.Keyword(null,"bullets","bullets",1734809024),bullet_id_38379], null),bullet_38381);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_t_fire_38361,((function (seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38358,first_bullet_t_38359,_BANG_t_fire_38361,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval){
return (function (p1__35290_SHARP_){
return (p1__35290_SHARP_ + bullet_interval);
});})(seq__35310_38263,chunk__35311_38264,count__35312_38265,i__35313_38266,seq__35309_38094,chunk__35314_38095,count__35315_38096,i__35316_38097,seq__35308_37852,chunk__35321_37853,count__35322_37854,i__35323_37855,time_last_bullet_fired_38358,first_bullet_t_38359,_BANG_t_fire_38361,vec__37831_38343,weapon_id_38344,weapon_38345,seq__35310_38328__$1,temp__5823__auto___38326__$2,vec__37750_38256,ship_id_38257,ship_38258,seq__35309_38230__$1,temp__5823__auto___38227__$1,vec__37479_38084,tribe_id_38085,tribe_38086,seq__35308_38078__$1,temp__5823__auto___38074,_BANG_world,bullet_interval))
);

continue;
} else {
}
break;
}
} else {
}


var G__38394 = cljs.core.next(seq__35310_38328__$1);
var G__38395 = null;
var G__38396 = (0);
var G__38397 = (0);
seq__35310_38263 = G__38394;
chunk__35311_38264 = G__38395;
count__35312_38265 = G__38396;
i__35313_38266 = G__38397;
continue;
}
} else {
}
}
break;
}

var G__38398 = cljs.core.next(seq__35309_38230__$1);
var G__38399 = null;
var G__38400 = (0);
var G__38401 = (0);
seq__35309_38094 = G__38398;
chunk__35314_38095 = G__38399;
count__35315_38096 = G__38400;
i__35316_38097 = G__38401;
continue;
}
} else {
}
}
break;
}

var G__38406 = cljs.core.next(seq__35308_38078__$1);
var G__38407 = null;
var G__38408 = (0);
var G__38409 = (0);
seq__35308_37852 = G__38406;
chunk__35321_37853 = G__38407;
count__35322_37854 = G__38408;
i__35323_37855 = G__38409;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=game.features.bullet_creation.js.map
