goog.provide('game.features.bullet_damage');
game.features.bullet_damage.bullet_damage = (function game$features$bullet_damage$bullet_damage(world,t){
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(world);
var seq__35462_43860 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__35467_43861 = null;
var count__35468_43862 = (0);
var i__35469_43863 = (0);
while(true){
if((i__35469_43863 < count__35468_43862)){
var vec__41619_43864 = chunk__35467_43861.cljs$core$IIndexed$_nth$arity$2(null, i__35469_43863);
var bullet_tribe_id_43865 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41619_43864,(0),null);
var bullet_tribe_43866 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41619_43864,(1),null);
var seq__35470_43867 = cljs.core.seq(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(bullet_tribe_43866));
var chunk__35471_43868 = null;
var count__35472_43869 = (0);
var i__35473_43870 = (0);
while(true){
if((i__35473_43870 < count__35472_43869)){
var vec__42772_43871 = chunk__35471_43868.cljs$core$IIndexed$_nth$arity$2(null, i__35473_43870);
var bullet_id_43872 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42772_43871,(0),null);
var bullet_43873 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42772_43871,(1),null);
var seq__42775_43874 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__42780_43875 = null;
var count__42781_43876 = (0);
var i__42782_43877 = (0);
while(true){
if((i__42782_43877 < count__42781_43876)){
var vec__42828_43878 = chunk__42780_43875.cljs$core$IIndexed$_nth$arity$2(null, i__42782_43877);
var base_tribe_id_43879 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42828_43878,(0),null);
var base_tribe_43880 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42828_43878,(1),null);
var seq__42783_43881 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_43880));
var chunk__42784_43882 = null;
var count__42785_43883 = (0);
var i__42786_43884 = (0);
while(true){
if((i__42786_43884 < count__42785_43883)){
var vec__42837_43885 = chunk__42784_43882.cljs$core$IIndexed$_nth$arity$2(null, i__42786_43884);
var base_id_43886 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42837_43885,(0),null);
var base_43887 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42837_43885,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_43879,bullet_tribe_id_43865)){
var dx_43888 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43887,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_43889 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43887,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_43888 < (60))) && ((dy_43889 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_43879,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_43886,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42783_43881,chunk__42784_43882,count__42785_43883,i__42786_43884,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43888,dy_43889,vec__42837_43885,base_id_43886,base_43887,vec__42828_43878,base_tribe_id_43879,base_tribe_43880,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42783_43881,chunk__42784_43882,count__42785_43883,i__42786_43884,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43888,dy_43889,vec__42837_43885,base_id_43886,base_43887,vec__42828_43878,base_tribe_id_43879,base_tribe_43880,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));
} else {
}
} else {
}


var G__43890 = seq__42783_43881;
var G__43891 = chunk__42784_43882;
var G__43892 = count__42785_43883;
var G__43893 = (i__42786_43884 + (1));
seq__42783_43881 = G__43890;
chunk__42784_43882 = G__43891;
count__42785_43883 = G__43892;
i__42786_43884 = G__43893;
continue;
} else {
var temp__5823__auto___43894 = cljs.core.seq(seq__42783_43881);
if(temp__5823__auto___43894){
var seq__42783_43895__$1 = temp__5823__auto___43894;
if(cljs.core.chunked_seq_QMARK_(seq__42783_43895__$1)){
var c__5525__auto___43896 = cljs.core.chunk_first(seq__42783_43895__$1);
var G__43897 = cljs.core.chunk_rest(seq__42783_43895__$1);
var G__43898 = c__5525__auto___43896;
var G__43899 = cljs.core.count(c__5525__auto___43896);
var G__43900 = (0);
seq__42783_43881 = G__43897;
chunk__42784_43882 = G__43898;
count__42785_43883 = G__43899;
i__42786_43884 = G__43900;
continue;
} else {
var vec__42840_43901 = cljs.core.first(seq__42783_43895__$1);
var base_id_43902 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840_43901,(0),null);
var base_43903 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840_43901,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_43879,bullet_tribe_id_43865)){
var dx_43904 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43903,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_43905 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43903,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_43904 < (60))) && ((dy_43905 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_43879,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_43902,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42783_43881,chunk__42784_43882,count__42785_43883,i__42786_43884,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43904,dy_43905,vec__42840_43901,base_id_43902,base_43903,seq__42783_43895__$1,temp__5823__auto___43894,vec__42828_43878,base_tribe_id_43879,base_tribe_43880,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42783_43881,chunk__42784_43882,count__42785_43883,i__42786_43884,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43904,dy_43905,vec__42840_43901,base_id_43902,base_43903,seq__42783_43895__$1,temp__5823__auto___43894,vec__42828_43878,base_tribe_id_43879,base_tribe_43880,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));
} else {
}
} else {
}


var G__43906 = cljs.core.next(seq__42783_43895__$1);
var G__43907 = null;
var G__43908 = (0);
var G__43909 = (0);
seq__42783_43881 = G__43906;
chunk__42784_43882 = G__43907;
count__42785_43883 = G__43908;
i__42786_43884 = G__43909;
continue;
}
} else {
}
}
break;
}

var G__43910 = seq__42775_43874;
var G__43911 = chunk__42780_43875;
var G__43912 = count__42781_43876;
var G__43913 = (i__42782_43877 + (1));
seq__42775_43874 = G__43910;
chunk__42780_43875 = G__43911;
count__42781_43876 = G__43912;
i__42782_43877 = G__43913;
continue;
} else {
var temp__5823__auto___43914 = cljs.core.seq(seq__42775_43874);
if(temp__5823__auto___43914){
var seq__42775_43915__$1 = temp__5823__auto___43914;
if(cljs.core.chunked_seq_QMARK_(seq__42775_43915__$1)){
var c__5525__auto___43916 = cljs.core.chunk_first(seq__42775_43915__$1);
var G__43917 = cljs.core.chunk_rest(seq__42775_43915__$1);
var G__43918 = c__5525__auto___43916;
var G__43919 = cljs.core.count(c__5525__auto___43916);
var G__43920 = (0);
seq__42775_43874 = G__43917;
chunk__42780_43875 = G__43918;
count__42781_43876 = G__43919;
i__42782_43877 = G__43920;
continue;
} else {
var vec__42843_43921 = cljs.core.first(seq__42775_43915__$1);
var base_tribe_id_43922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843_43921,(0),null);
var base_tribe_43923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843_43921,(1),null);
var seq__42776_43924 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_43923));
var chunk__42777_43925 = null;
var count__42778_43926 = (0);
var i__42779_43927 = (0);
while(true){
if((i__42779_43927 < count__42778_43926)){
var vec__42852_43928 = chunk__42777_43925.cljs$core$IIndexed$_nth$arity$2(null, i__42779_43927);
var base_id_43929 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42852_43928,(0),null);
var base_43930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42852_43928,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_43922,bullet_tribe_id_43865)){
var dx_43931 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43930,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_43932 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43930,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_43931 < (60))) && ((dy_43932 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_43922,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_43929,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42776_43924,chunk__42777_43925,count__42778_43926,i__42779_43927,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43931,dy_43932,vec__42852_43928,base_id_43929,base_43930,vec__42843_43921,base_tribe_id_43922,base_tribe_43923,seq__42775_43915__$1,temp__5823__auto___43914,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42776_43924,chunk__42777_43925,count__42778_43926,i__42779_43927,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43931,dy_43932,vec__42852_43928,base_id_43929,base_43930,vec__42843_43921,base_tribe_id_43922,base_tribe_43923,seq__42775_43915__$1,temp__5823__auto___43914,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));
} else {
}
} else {
}


var G__43933 = seq__42776_43924;
var G__43934 = chunk__42777_43925;
var G__43935 = count__42778_43926;
var G__43936 = (i__42779_43927 + (1));
seq__42776_43924 = G__43933;
chunk__42777_43925 = G__43934;
count__42778_43926 = G__43935;
i__42779_43927 = G__43936;
continue;
} else {
var temp__5823__auto___43937__$1 = cljs.core.seq(seq__42776_43924);
if(temp__5823__auto___43937__$1){
var seq__42776_43938__$1 = temp__5823__auto___43937__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42776_43938__$1)){
var c__5525__auto___43939 = cljs.core.chunk_first(seq__42776_43938__$1);
var G__43940 = cljs.core.chunk_rest(seq__42776_43938__$1);
var G__43941 = c__5525__auto___43939;
var G__43942 = cljs.core.count(c__5525__auto___43939);
var G__43943 = (0);
seq__42776_43924 = G__43940;
chunk__42777_43925 = G__43941;
count__42778_43926 = G__43942;
i__42779_43927 = G__43943;
continue;
} else {
var vec__42855_43944 = cljs.core.first(seq__42776_43938__$1);
var base_id_43945 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42855_43944,(0),null);
var base_43946 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42855_43944,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_43922,bullet_tribe_id_43865)){
var dx_43947 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43946,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_43948 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_43946,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_43947 < (60))) && ((dy_43948 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_43922,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_43945,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42776_43924,chunk__42777_43925,count__42778_43926,i__42779_43927,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43947,dy_43948,vec__42855_43944,base_id_43945,base_43946,seq__42776_43938__$1,temp__5823__auto___43937__$1,vec__42843_43921,base_tribe_id_43922,base_tribe_43923,seq__42775_43915__$1,temp__5823__auto___43914,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42776_43924,chunk__42777_43925,count__42778_43926,i__42779_43927,seq__42775_43874,chunk__42780_43875,count__42781_43876,i__42782_43877,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43947,dy_43948,vec__42855_43944,base_id_43945,base_43946,seq__42776_43938__$1,temp__5823__auto___43937__$1,vec__42843_43921,base_tribe_id_43922,base_tribe_43923,seq__42775_43915__$1,temp__5823__auto___43914,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));
} else {
}
} else {
}


var G__43953 = cljs.core.next(seq__42776_43938__$1);
var G__43954 = null;
var G__43955 = (0);
var G__43956 = (0);
seq__42776_43924 = G__43953;
chunk__42777_43925 = G__43954;
count__42778_43926 = G__43955;
i__42779_43927 = G__43956;
continue;
}
} else {
}
}
break;
}

var G__43957 = cljs.core.next(seq__42775_43915__$1);
var G__43958 = null;
var G__43959 = (0);
var G__43960 = (0);
seq__42775_43874 = G__43957;
chunk__42780_43875 = G__43958;
count__42781_43876 = G__43959;
i__42782_43877 = G__43960;
continue;
}
} else {
}
}
break;
}

var seq__42858_43961 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__42863_43962 = null;
var count__42864_43963 = (0);
var i__42865_43964 = (0);
while(true){
if((i__42865_43964 < count__42864_43963)){
var vec__42916_43965 = chunk__42863_43962.cljs$core$IIndexed$_nth$arity$2(null, i__42865_43964);
var ship_tribe_id_43966 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916_43965,(0),null);
var ship_tribe_43967 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916_43965,(1),null);
var seq__42866_43968 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_43967));
var chunk__42867_43969 = null;
var count__42868_43970 = (0);
var i__42869_43971 = (0);
while(true){
if((i__42869_43971 < count__42868_43970)){
var vec__42929_43972 = chunk__42867_43969.cljs$core$IIndexed$_nth$arity$2(null, i__42869_43971);
var ship_id_43973 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42929_43972,(0),null);
var ship_43974 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42929_43972,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_43966,bullet_tribe_id_43865)){
var dx_43975 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_43974,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_43976 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_43974,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_43975 < (60))) && ((dy_43976 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_43973,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));

var G__42932_43977 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42932_43978__$1 = (((G__42932_43977 instanceof cljs.core.Keyword))?G__42932_43977.fqn:null);
switch (G__42932_43978__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42932_43977,G__42932_43978__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42932_43977,G__42932_43978__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42932_43977,G__42932_43978__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42932_43977,G__42932_43978__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__42933_43980 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42933_43981__$1 = (((G__42933_43980 instanceof cljs.core.Keyword))?G__42933_43980.fqn:null);
switch (G__42933_43981__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_43966], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42933_43980,G__42933_43981__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42933_43980,G__42933_43981__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_43966], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42933_43980,G__42933_43981__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42933_43980,G__42933_43981__$1,dx_43975,dy_43976,vec__42929_43972,ship_id_43973,ship_43974,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__43986 = seq__42866_43968;
var G__43987 = chunk__42867_43969;
var G__43988 = count__42868_43970;
var G__43989 = (i__42869_43971 + (1));
seq__42866_43968 = G__43986;
chunk__42867_43969 = G__43987;
count__42868_43970 = G__43988;
i__42869_43971 = G__43989;
continue;
} else {
var temp__5823__auto___43990 = cljs.core.seq(seq__42866_43968);
if(temp__5823__auto___43990){
var seq__42866_43991__$1 = temp__5823__auto___43990;
if(cljs.core.chunked_seq_QMARK_(seq__42866_43991__$1)){
var c__5525__auto___43992 = cljs.core.chunk_first(seq__42866_43991__$1);
var G__43993 = cljs.core.chunk_rest(seq__42866_43991__$1);
var G__43994 = c__5525__auto___43992;
var G__43995 = cljs.core.count(c__5525__auto___43992);
var G__43996 = (0);
seq__42866_43968 = G__43993;
chunk__42867_43969 = G__43994;
count__42868_43970 = G__43995;
i__42869_43971 = G__43996;
continue;
} else {
var vec__42934_43997 = cljs.core.first(seq__42866_43991__$1);
var ship_id_43998 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42934_43997,(0),null);
var ship_43999 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42934_43997,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_43966,bullet_tribe_id_43865)){
var dx_44000 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_43999,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44001 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_43999,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44000 < (60))) && ((dy_44001 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_43998,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));

var G__42937_44002 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42937_44003__$1 = (((G__42937_44002 instanceof cljs.core.Keyword))?G__42937_44002.fqn:null);
switch (G__42937_44003__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42937_44002,G__42937_44003__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42937_44002,G__42937_44003__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_43966,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42937_44002,G__42937_44003__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42937_44002,G__42937_44003__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__42938_44005 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42938_44006__$1 = (((G__42938_44005 instanceof cljs.core.Keyword))?G__42938_44005.fqn:null);
switch (G__42938_44006__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_43966], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42938_44005,G__42938_44006__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42938_44005,G__42938_44006__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_43966], null),((function (seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42938_44005,G__42938_44006__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42866_43968,chunk__42867_43969,count__42868_43970,i__42869_43971,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42938_44005,G__42938_44006__$1,dx_44000,dy_44001,vec__42934_43997,ship_id_43998,ship_43999,seq__42866_43991__$1,temp__5823__auto___43990,vec__42916_43965,ship_tribe_id_43966,ship_tribe_43967,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44011 = cljs.core.next(seq__42866_43991__$1);
var G__44012 = null;
var G__44013 = (0);
var G__44014 = (0);
seq__42866_43968 = G__44011;
chunk__42867_43969 = G__44012;
count__42868_43970 = G__44013;
i__42869_43971 = G__44014;
continue;
}
} else {
}
}
break;
}

var G__44015 = seq__42858_43961;
var G__44016 = chunk__42863_43962;
var G__44017 = count__42864_43963;
var G__44018 = (i__42865_43964 + (1));
seq__42858_43961 = G__44015;
chunk__42863_43962 = G__44016;
count__42864_43963 = G__44017;
i__42865_43964 = G__44018;
continue;
} else {
var temp__5823__auto___44019 = cljs.core.seq(seq__42858_43961);
if(temp__5823__auto___44019){
var seq__42858_44020__$1 = temp__5823__auto___44019;
if(cljs.core.chunked_seq_QMARK_(seq__42858_44020__$1)){
var c__5525__auto___44021 = cljs.core.chunk_first(seq__42858_44020__$1);
var G__44022 = cljs.core.chunk_rest(seq__42858_44020__$1);
var G__44023 = c__5525__auto___44021;
var G__44024 = cljs.core.count(c__5525__auto___44021);
var G__44025 = (0);
seq__42858_43961 = G__44022;
chunk__42863_43962 = G__44023;
count__42864_43963 = G__44024;
i__42865_43964 = G__44025;
continue;
} else {
var vec__42939_44026 = cljs.core.first(seq__42858_44020__$1);
var ship_tribe_id_44027 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42939_44026,(0),null);
var ship_tribe_44028 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42939_44026,(1),null);
var seq__42859_44029 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44028));
var chunk__42860_44030 = null;
var count__42861_44031 = (0);
var i__42862_44032 = (0);
while(true){
if((i__42862_44032 < count__42861_44031)){
var vec__42952_44033 = chunk__42860_44030.cljs$core$IIndexed$_nth$arity$2(null, i__42862_44032);
var ship_id_44034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952_44033,(0),null);
var ship_44035 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952_44033,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44027,bullet_tribe_id_43865)){
var dx_44036 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44035,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44037 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44035,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44036 < (60))) && ((dy_44037 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44034,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));

var G__42955_44038 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42955_44039__$1 = (((G__42955_44038 instanceof cljs.core.Keyword))?G__42955_44038.fqn:null);
switch (G__42955_44039__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42955_44038,G__42955_44039__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42955_44038,G__42955_44039__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42955_44038,G__42955_44039__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42955_44038,G__42955_44039__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__42956_44041 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42956_44042__$1 = (((G__42956_44041 instanceof cljs.core.Keyword))?G__42956_44041.fqn:null);
switch (G__42956_44042__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44027], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42956_44041,G__42956_44042__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42956_44041,G__42956_44042__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44027], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42956_44041,G__42956_44042__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42956_44041,G__42956_44042__$1,dx_44036,dy_44037,vec__42952_44033,ship_id_44034,ship_44035,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44044 = seq__42859_44029;
var G__44045 = chunk__42860_44030;
var G__44046 = count__42861_44031;
var G__44047 = (i__42862_44032 + (1));
seq__42859_44029 = G__44044;
chunk__42860_44030 = G__44045;
count__42861_44031 = G__44046;
i__42862_44032 = G__44047;
continue;
} else {
var temp__5823__auto___44048__$1 = cljs.core.seq(seq__42859_44029);
if(temp__5823__auto___44048__$1){
var seq__42859_44049__$1 = temp__5823__auto___44048__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42859_44049__$1)){
var c__5525__auto___44050 = cljs.core.chunk_first(seq__42859_44049__$1);
var G__44051 = cljs.core.chunk_rest(seq__42859_44049__$1);
var G__44052 = c__5525__auto___44050;
var G__44053 = cljs.core.count(c__5525__auto___44050);
var G__44054 = (0);
seq__42859_44029 = G__44051;
chunk__42860_44030 = G__44052;
count__42861_44031 = G__44053;
i__42862_44032 = G__44054;
continue;
} else {
var vec__42957_44055 = cljs.core.first(seq__42859_44049__$1);
var ship_id_44056 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42957_44055,(0),null);
var ship_44057 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42957_44055,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44027,bullet_tribe_id_43865)){
var dx_44058 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44057,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44059 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_43873,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44057,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44058 < (60))) && ((dy_44059 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44056,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_43872], 0));

var G__42960_44060 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42960_44061__$1 = (((G__42960_44060 instanceof cljs.core.Keyword))?G__42960_44060.fqn:null);
switch (G__42960_44061__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42960_44060,G__42960_44061__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42960_44060,G__42960_44061__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44027,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42960_44060,G__42960_44061__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42960_44060,G__42960_44061__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__42961_44063 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__42961_44064__$1 = (((G__42961_44063 instanceof cljs.core.Keyword))?G__42961_44063.fqn:null);
switch (G__42961_44064__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44027], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42961_44063,G__42961_44064__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42961_44063,G__42961_44064__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44027], null),((function (seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42961_44063,G__42961_44064__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__42859_44029,chunk__42860_44030,count__42861_44031,i__42862_44032,seq__42858_43961,chunk__42863_43962,count__42864_43963,i__42865_43964,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__42961_44063,G__42961_44064__$1,dx_44058,dy_44059,vec__42957_44055,ship_id_44056,ship_44057,seq__42859_44049__$1,temp__5823__auto___44048__$1,vec__42939_44026,ship_tribe_id_44027,ship_tribe_44028,seq__42858_44020__$1,temp__5823__auto___44019,vec__42772_43871,bullet_id_43872,bullet_43873,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44066 = cljs.core.next(seq__42859_44049__$1);
var G__44067 = null;
var G__44068 = (0);
var G__44069 = (0);
seq__42859_44029 = G__44066;
chunk__42860_44030 = G__44067;
count__42861_44031 = G__44068;
i__42862_44032 = G__44069;
continue;
}
} else {
}
}
break;
}

var G__44070 = cljs.core.next(seq__42858_44020__$1);
var G__44071 = null;
var G__44072 = (0);
var G__44073 = (0);
seq__42858_43961 = G__44070;
chunk__42863_43962 = G__44071;
count__42864_43963 = G__44072;
i__42865_43964 = G__44073;
continue;
}
} else {
}
}
break;
}


var G__44074 = seq__35470_43867;
var G__44075 = chunk__35471_43868;
var G__44076 = count__35472_43869;
var G__44077 = (i__35473_43870 + (1));
seq__35470_43867 = G__44074;
chunk__35471_43868 = G__44075;
count__35472_43869 = G__44076;
i__35473_43870 = G__44077;
continue;
} else {
var temp__5823__auto___44078 = cljs.core.seq(seq__35470_43867);
if(temp__5823__auto___44078){
var seq__35470_44079__$1 = temp__5823__auto___44078;
if(cljs.core.chunked_seq_QMARK_(seq__35470_44079__$1)){
var c__5525__auto___44080 = cljs.core.chunk_first(seq__35470_44079__$1);
var G__44081 = cljs.core.chunk_rest(seq__35470_44079__$1);
var G__44082 = c__5525__auto___44080;
var G__44083 = cljs.core.count(c__5525__auto___44080);
var G__44084 = (0);
seq__35470_43867 = G__44081;
chunk__35471_43868 = G__44082;
count__35472_43869 = G__44083;
i__35473_43870 = G__44084;
continue;
} else {
var vec__42962_44085 = cljs.core.first(seq__35470_44079__$1);
var bullet_id_44086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42962_44085,(0),null);
var bullet_44087 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42962_44085,(1),null);
var seq__42965_44088 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__42970_44089 = null;
var count__42971_44090 = (0);
var i__42972_44091 = (0);
while(true){
if((i__42972_44091 < count__42971_44090)){
var vec__43007_44092 = chunk__42970_44089.cljs$core$IIndexed$_nth$arity$2(null, i__42972_44091);
var base_tribe_id_44093 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43007_44092,(0),null);
var base_tribe_44094 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43007_44092,(1),null);
var seq__42973_44095 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44094));
var chunk__42974_44096 = null;
var count__42975_44097 = (0);
var i__42976_44098 = (0);
while(true){
if((i__42976_44098 < count__42975_44097)){
var vec__43016_44099 = chunk__42974_44096.cljs$core$IIndexed$_nth$arity$2(null, i__42976_44098);
var base_id_44100 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43016_44099,(0),null);
var base_44101 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43016_44099,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44093,bullet_tribe_id_43865)){
var dx_44102 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44101,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44103 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44101,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44102 < (60))) && ((dy_44103 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44093,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44100,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42973_44095,chunk__42974_44096,count__42975_44097,i__42976_44098,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44102,dy_44103,vec__43016_44099,base_id_44100,base_44101,vec__43007_44092,base_tribe_id_44093,base_tribe_44094,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42973_44095,chunk__42974_44096,count__42975_44097,i__42976_44098,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44102,dy_44103,vec__43016_44099,base_id_44100,base_44101,vec__43007_44092,base_tribe_id_44093,base_tribe_44094,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));
} else {
}
} else {
}


var G__44104 = seq__42973_44095;
var G__44105 = chunk__42974_44096;
var G__44106 = count__42975_44097;
var G__44107 = (i__42976_44098 + (1));
seq__42973_44095 = G__44104;
chunk__42974_44096 = G__44105;
count__42975_44097 = G__44106;
i__42976_44098 = G__44107;
continue;
} else {
var temp__5823__auto___44108__$1 = cljs.core.seq(seq__42973_44095);
if(temp__5823__auto___44108__$1){
var seq__42973_44109__$1 = temp__5823__auto___44108__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42973_44109__$1)){
var c__5525__auto___44110 = cljs.core.chunk_first(seq__42973_44109__$1);
var G__44111 = cljs.core.chunk_rest(seq__42973_44109__$1);
var G__44112 = c__5525__auto___44110;
var G__44113 = cljs.core.count(c__5525__auto___44110);
var G__44114 = (0);
seq__42973_44095 = G__44111;
chunk__42974_44096 = G__44112;
count__42975_44097 = G__44113;
i__42976_44098 = G__44114;
continue;
} else {
var vec__43019_44115 = cljs.core.first(seq__42973_44109__$1);
var base_id_44116 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43019_44115,(0),null);
var base_44117 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43019_44115,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44093,bullet_tribe_id_43865)){
var dx_44118 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44117,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44119 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44117,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44118 < (60))) && ((dy_44119 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44093,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44116,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42973_44095,chunk__42974_44096,count__42975_44097,i__42976_44098,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44118,dy_44119,vec__43019_44115,base_id_44116,base_44117,seq__42973_44109__$1,temp__5823__auto___44108__$1,vec__43007_44092,base_tribe_id_44093,base_tribe_44094,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42973_44095,chunk__42974_44096,count__42975_44097,i__42976_44098,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44118,dy_44119,vec__43019_44115,base_id_44116,base_44117,seq__42973_44109__$1,temp__5823__auto___44108__$1,vec__43007_44092,base_tribe_id_44093,base_tribe_44094,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));
} else {
}
} else {
}


var G__44121 = cljs.core.next(seq__42973_44109__$1);
var G__44122 = null;
var G__44123 = (0);
var G__44124 = (0);
seq__42973_44095 = G__44121;
chunk__42974_44096 = G__44122;
count__42975_44097 = G__44123;
i__42976_44098 = G__44124;
continue;
}
} else {
}
}
break;
}

var G__44125 = seq__42965_44088;
var G__44126 = chunk__42970_44089;
var G__44127 = count__42971_44090;
var G__44128 = (i__42972_44091 + (1));
seq__42965_44088 = G__44125;
chunk__42970_44089 = G__44126;
count__42971_44090 = G__44127;
i__42972_44091 = G__44128;
continue;
} else {
var temp__5823__auto___44129__$1 = cljs.core.seq(seq__42965_44088);
if(temp__5823__auto___44129__$1){
var seq__42965_44130__$1 = temp__5823__auto___44129__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42965_44130__$1)){
var c__5525__auto___44131 = cljs.core.chunk_first(seq__42965_44130__$1);
var G__44132 = cljs.core.chunk_rest(seq__42965_44130__$1);
var G__44133 = c__5525__auto___44131;
var G__44134 = cljs.core.count(c__5525__auto___44131);
var G__44135 = (0);
seq__42965_44088 = G__44132;
chunk__42970_44089 = G__44133;
count__42971_44090 = G__44134;
i__42972_44091 = G__44135;
continue;
} else {
var vec__43022_44136 = cljs.core.first(seq__42965_44130__$1);
var base_tribe_id_44137 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43022_44136,(0),null);
var base_tribe_44138 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43022_44136,(1),null);
var seq__42966_44139 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44138));
var chunk__42967_44140 = null;
var count__42968_44141 = (0);
var i__42969_44142 = (0);
while(true){
if((i__42969_44142 < count__42968_44141)){
var vec__43031_44144 = chunk__42967_44140.cljs$core$IIndexed$_nth$arity$2(null, i__42969_44142);
var base_id_44145 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43031_44144,(0),null);
var base_44146 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43031_44144,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44137,bullet_tribe_id_43865)){
var dx_44147 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44146,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44148 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44146,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44147 < (60))) && ((dy_44148 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44137,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44145,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42966_44139,chunk__42967_44140,count__42968_44141,i__42969_44142,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44147,dy_44148,vec__43031_44144,base_id_44145,base_44146,vec__43022_44136,base_tribe_id_44137,base_tribe_44138,seq__42965_44130__$1,temp__5823__auto___44129__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42966_44139,chunk__42967_44140,count__42968_44141,i__42969_44142,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44147,dy_44148,vec__43031_44144,base_id_44145,base_44146,vec__43022_44136,base_tribe_id_44137,base_tribe_44138,seq__42965_44130__$1,temp__5823__auto___44129__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));
} else {
}
} else {
}


var G__44149 = seq__42966_44139;
var G__44150 = chunk__42967_44140;
var G__44151 = count__42968_44141;
var G__44152 = (i__42969_44142 + (1));
seq__42966_44139 = G__44149;
chunk__42967_44140 = G__44150;
count__42968_44141 = G__44151;
i__42969_44142 = G__44152;
continue;
} else {
var temp__5823__auto___44153__$2 = cljs.core.seq(seq__42966_44139);
if(temp__5823__auto___44153__$2){
var seq__42966_44154__$1 = temp__5823__auto___44153__$2;
if(cljs.core.chunked_seq_QMARK_(seq__42966_44154__$1)){
var c__5525__auto___44155 = cljs.core.chunk_first(seq__42966_44154__$1);
var G__44156 = cljs.core.chunk_rest(seq__42966_44154__$1);
var G__44157 = c__5525__auto___44155;
var G__44158 = cljs.core.count(c__5525__auto___44155);
var G__44159 = (0);
seq__42966_44139 = G__44156;
chunk__42967_44140 = G__44157;
count__42968_44141 = G__44158;
i__42969_44142 = G__44159;
continue;
} else {
var vec__43034_44160 = cljs.core.first(seq__42966_44154__$1);
var base_id_44161 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43034_44160,(0),null);
var base_44162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43034_44160,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44137,bullet_tribe_id_43865)){
var dx_44163 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44162,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44164 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44162,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44163 < (60))) && ((dy_44164 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44137,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44161,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__42966_44139,chunk__42967_44140,count__42968_44141,i__42969_44142,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44163,dy_44164,vec__43034_44160,base_id_44161,base_44162,seq__42966_44154__$1,temp__5823__auto___44153__$2,vec__43022_44136,base_tribe_id_44137,base_tribe_44138,seq__42965_44130__$1,temp__5823__auto___44129__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__42966_44139,chunk__42967_44140,count__42968_44141,i__42969_44142,seq__42965_44088,chunk__42970_44089,count__42971_44090,i__42972_44091,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44163,dy_44164,vec__43034_44160,base_id_44161,base_44162,seq__42966_44154__$1,temp__5823__auto___44153__$2,vec__43022_44136,base_tribe_id_44137,base_tribe_44138,seq__42965_44130__$1,temp__5823__auto___44129__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));
} else {
}
} else {
}


var G__44169 = cljs.core.next(seq__42966_44154__$1);
var G__44170 = null;
var G__44171 = (0);
var G__44172 = (0);
seq__42966_44139 = G__44169;
chunk__42967_44140 = G__44170;
count__42968_44141 = G__44171;
i__42969_44142 = G__44172;
continue;
}
} else {
}
}
break;
}

var G__44173 = cljs.core.next(seq__42965_44130__$1);
var G__44174 = null;
var G__44175 = (0);
var G__44176 = (0);
seq__42965_44088 = G__44173;
chunk__42970_44089 = G__44174;
count__42971_44090 = G__44175;
i__42972_44091 = G__44176;
continue;
}
} else {
}
}
break;
}

var seq__43037_44177 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__43042_44178 = null;
var count__43043_44179 = (0);
var i__43044_44180 = (0);
while(true){
if((i__43044_44180 < count__43043_44179)){
var vec__43095_44181 = chunk__43042_44178.cljs$core$IIndexed$_nth$arity$2(null, i__43044_44180);
var ship_tribe_id_44182 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43095_44181,(0),null);
var ship_tribe_44183 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43095_44181,(1),null);
var seq__43045_44184 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44183));
var chunk__43046_44185 = null;
var count__43047_44186 = (0);
var i__43048_44187 = (0);
while(true){
if((i__43048_44187 < count__43047_44186)){
var vec__43108_44188 = chunk__43046_44185.cljs$core$IIndexed$_nth$arity$2(null, i__43048_44187);
var ship_id_44189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43108_44188,(0),null);
var ship_44190 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43108_44188,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44182,bullet_tribe_id_43865)){
var dx_44191 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44190,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44192 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44190,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44191 < (60))) && ((dy_44192 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44189,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));

var G__43111_44193 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43111_44194__$1 = (((G__43111_44193 instanceof cljs.core.Keyword))?G__43111_44193.fqn:null);
switch (G__43111_44194__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43111_44193,G__43111_44194__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43111_44193,G__43111_44194__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43111_44193,G__43111_44194__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43111_44193,G__43111_44194__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__43112_44196 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43112_44197__$1 = (((G__43112_44196 instanceof cljs.core.Keyword))?G__43112_44196.fqn:null);
switch (G__43112_44197__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44182], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43112_44196,G__43112_44197__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43112_44196,G__43112_44197__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44182], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43112_44196,G__43112_44197__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43112_44196,G__43112_44197__$1,dx_44191,dy_44192,vec__43108_44188,ship_id_44189,ship_44190,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44203 = seq__43045_44184;
var G__44204 = chunk__43046_44185;
var G__44205 = count__43047_44186;
var G__44206 = (i__43048_44187 + (1));
seq__43045_44184 = G__44203;
chunk__43046_44185 = G__44204;
count__43047_44186 = G__44205;
i__43048_44187 = G__44206;
continue;
} else {
var temp__5823__auto___44207__$1 = cljs.core.seq(seq__43045_44184);
if(temp__5823__auto___44207__$1){
var seq__43045_44208__$1 = temp__5823__auto___44207__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43045_44208__$1)){
var c__5525__auto___44209 = cljs.core.chunk_first(seq__43045_44208__$1);
var G__44210 = cljs.core.chunk_rest(seq__43045_44208__$1);
var G__44211 = c__5525__auto___44209;
var G__44212 = cljs.core.count(c__5525__auto___44209);
var G__44213 = (0);
seq__43045_44184 = G__44210;
chunk__43046_44185 = G__44211;
count__43047_44186 = G__44212;
i__43048_44187 = G__44213;
continue;
} else {
var vec__43113_44214 = cljs.core.first(seq__43045_44208__$1);
var ship_id_44215 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43113_44214,(0),null);
var ship_44216 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43113_44214,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44182,bullet_tribe_id_43865)){
var dx_44217 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44216,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44218 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44216,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44217 < (60))) && ((dy_44218 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44215,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));

var G__43116_44219 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43116_44220__$1 = (((G__43116_44219 instanceof cljs.core.Keyword))?G__43116_44219.fqn:null);
switch (G__43116_44220__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43116_44219,G__43116_44220__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43116_44219,G__43116_44220__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44182,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43116_44219,G__43116_44220__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43116_44219,G__43116_44220__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__43117_44223 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43117_44224__$1 = (((G__43117_44223 instanceof cljs.core.Keyword))?G__43117_44223.fqn:null);
switch (G__43117_44224__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44182], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43117_44223,G__43117_44224__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43117_44223,G__43117_44224__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44182], null),((function (seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43117_44223,G__43117_44224__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43045_44184,chunk__43046_44185,count__43047_44186,i__43048_44187,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43117_44223,G__43117_44224__$1,dx_44217,dy_44218,vec__43113_44214,ship_id_44215,ship_44216,seq__43045_44208__$1,temp__5823__auto___44207__$1,vec__43095_44181,ship_tribe_id_44182,ship_tribe_44183,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44233 = cljs.core.next(seq__43045_44208__$1);
var G__44234 = null;
var G__44235 = (0);
var G__44236 = (0);
seq__43045_44184 = G__44233;
chunk__43046_44185 = G__44234;
count__43047_44186 = G__44235;
i__43048_44187 = G__44236;
continue;
}
} else {
}
}
break;
}

var G__44237 = seq__43037_44177;
var G__44238 = chunk__43042_44178;
var G__44239 = count__43043_44179;
var G__44240 = (i__43044_44180 + (1));
seq__43037_44177 = G__44237;
chunk__43042_44178 = G__44238;
count__43043_44179 = G__44239;
i__43044_44180 = G__44240;
continue;
} else {
var temp__5823__auto___44241__$1 = cljs.core.seq(seq__43037_44177);
if(temp__5823__auto___44241__$1){
var seq__43037_44242__$1 = temp__5823__auto___44241__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43037_44242__$1)){
var c__5525__auto___44243 = cljs.core.chunk_first(seq__43037_44242__$1);
var G__44244 = cljs.core.chunk_rest(seq__43037_44242__$1);
var G__44245 = c__5525__auto___44243;
var G__44246 = cljs.core.count(c__5525__auto___44243);
var G__44247 = (0);
seq__43037_44177 = G__44244;
chunk__43042_44178 = G__44245;
count__43043_44179 = G__44246;
i__43044_44180 = G__44247;
continue;
} else {
var vec__43118_44248 = cljs.core.first(seq__43037_44242__$1);
var ship_tribe_id_44249 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43118_44248,(0),null);
var ship_tribe_44250 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43118_44248,(1),null);
var seq__43038_44251 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44250));
var chunk__43039_44252 = null;
var count__43040_44253 = (0);
var i__43041_44254 = (0);
while(true){
if((i__43041_44254 < count__43040_44253)){
var vec__43131_44255 = chunk__43039_44252.cljs$core$IIndexed$_nth$arity$2(null, i__43041_44254);
var ship_id_44256 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43131_44255,(0),null);
var ship_44257 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43131_44255,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44249,bullet_tribe_id_43865)){
var dx_44258 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44257,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44259 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44257,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44258 < (60))) && ((dy_44259 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44256,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));

var G__43134_44260 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43134_44261__$1 = (((G__43134_44260 instanceof cljs.core.Keyword))?G__43134_44260.fqn:null);
switch (G__43134_44261__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43134_44260,G__43134_44261__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43134_44260,G__43134_44261__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43134_44260,G__43134_44261__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43134_44260,G__43134_44261__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__43135_44263 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43135_44264__$1 = (((G__43135_44263 instanceof cljs.core.Keyword))?G__43135_44263.fqn:null);
switch (G__43135_44264__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44249], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43135_44263,G__43135_44264__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43135_44263,G__43135_44264__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44249], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43135_44263,G__43135_44264__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43135_44263,G__43135_44264__$1,dx_44258,dy_44259,vec__43131_44255,ship_id_44256,ship_44257,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44274 = seq__43038_44251;
var G__44275 = chunk__43039_44252;
var G__44276 = count__43040_44253;
var G__44277 = (i__43041_44254 + (1));
seq__43038_44251 = G__44274;
chunk__43039_44252 = G__44275;
count__43040_44253 = G__44276;
i__43041_44254 = G__44277;
continue;
} else {
var temp__5823__auto___44278__$2 = cljs.core.seq(seq__43038_44251);
if(temp__5823__auto___44278__$2){
var seq__43038_44279__$1 = temp__5823__auto___44278__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43038_44279__$1)){
var c__5525__auto___44280 = cljs.core.chunk_first(seq__43038_44279__$1);
var G__44281 = cljs.core.chunk_rest(seq__43038_44279__$1);
var G__44282 = c__5525__auto___44280;
var G__44283 = cljs.core.count(c__5525__auto___44280);
var G__44284 = (0);
seq__43038_44251 = G__44281;
chunk__43039_44252 = G__44282;
count__43040_44253 = G__44283;
i__43041_44254 = G__44284;
continue;
} else {
var vec__43136_44285 = cljs.core.first(seq__43038_44279__$1);
var ship_id_44286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43136_44285,(0),null);
var ship_44287 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43136_44285,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44249,bullet_tribe_id_43865)){
var dx_44292 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44287,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44293 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44087,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44287,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44292 < (60))) && ((dy_44293 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44286,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44086], 0));

var G__43139_44294 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43139_44295__$1 = (((G__43139_44294 instanceof cljs.core.Keyword))?G__43139_44294.fqn:null);
switch (G__43139_44295__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43139_44294,G__43139_44295__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43139_44294,G__43139_44295__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44249,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_43865], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43139_44294,G__43139_44295__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43139_44294,G__43139_44295__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}

var G__43140_44301 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43140_44302__$1 = (((G__43140_44301 instanceof cljs.core.Keyword))?G__43140_44301.fqn:null);
switch (G__43140_44302__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44249], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43140_44301,G__43140_44302__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43140_44301,G__43140_44302__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_43865,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44249], null),((function (seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43140_44301,G__43140_44302__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43038_44251,chunk__43039_44252,count__43040_44253,i__43041_44254,seq__43037_44177,chunk__43042_44178,count__43043_44179,i__43044_44180,seq__35470_43867,chunk__35471_43868,count__35472_43869,i__35473_43870,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43140_44301,G__43140_44302__$1,dx_44292,dy_44293,vec__43136_44285,ship_id_44286,ship_44287,seq__43038_44279__$1,temp__5823__auto___44278__$2,vec__43118_44248,ship_tribe_id_44249,ship_tribe_44250,seq__43037_44242__$1,temp__5823__auto___44241__$1,vec__42962_44085,bullet_id_44086,bullet_44087,seq__35470_44079__$1,temp__5823__auto___44078,vec__41619_43864,bullet_tribe_id_43865,bullet_tribe_43866,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44304 = cljs.core.next(seq__43038_44279__$1);
var G__44305 = null;
var G__44306 = (0);
var G__44307 = (0);
seq__43038_44251 = G__44304;
chunk__43039_44252 = G__44305;
count__43040_44253 = G__44306;
i__43041_44254 = G__44307;
continue;
}
} else {
}
}
break;
}

var G__44308 = cljs.core.next(seq__43037_44242__$1);
var G__44309 = null;
var G__44310 = (0);
var G__44311 = (0);
seq__43037_44177 = G__44308;
chunk__43042_44178 = G__44309;
count__43043_44179 = G__44310;
i__43044_44180 = G__44311;
continue;
}
} else {
}
}
break;
}


var G__44312 = cljs.core.next(seq__35470_44079__$1);
var G__44313 = null;
var G__44314 = (0);
var G__44315 = (0);
seq__35470_43867 = G__44312;
chunk__35471_43868 = G__44313;
count__35472_43869 = G__44314;
i__35473_43870 = G__44315;
continue;
}
} else {
}
}
break;
}

var G__44316 = seq__35462_43860;
var G__44317 = chunk__35467_43861;
var G__44318 = count__35468_43862;
var G__44319 = (i__35469_43863 + (1));
seq__35462_43860 = G__44316;
chunk__35467_43861 = G__44317;
count__35468_43862 = G__44318;
i__35469_43863 = G__44319;
continue;
} else {
var temp__5823__auto___44324 = cljs.core.seq(seq__35462_43860);
if(temp__5823__auto___44324){
var seq__35462_44325__$1 = temp__5823__auto___44324;
if(cljs.core.chunked_seq_QMARK_(seq__35462_44325__$1)){
var c__5525__auto___44326 = cljs.core.chunk_first(seq__35462_44325__$1);
var G__44327 = cljs.core.chunk_rest(seq__35462_44325__$1);
var G__44328 = c__5525__auto___44326;
var G__44329 = cljs.core.count(c__5525__auto___44326);
var G__44330 = (0);
seq__35462_43860 = G__44327;
chunk__35467_43861 = G__44328;
count__35468_43862 = G__44329;
i__35469_43863 = G__44330;
continue;
} else {
var vec__43141_44331 = cljs.core.first(seq__35462_44325__$1);
var bullet_tribe_id_44332 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43141_44331,(0),null);
var bullet_tribe_44333 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43141_44331,(1),null);
var seq__35463_44334 = cljs.core.seq(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(bullet_tribe_44333));
var chunk__35464_44335 = null;
var count__35465_44336 = (0);
var i__35466_44337 = (0);
while(true){
if((i__35466_44337 < count__35465_44336)){
var vec__43502_44338 = chunk__35464_44335.cljs$core$IIndexed$_nth$arity$2(null, i__35466_44337);
var bullet_id_44339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43502_44338,(0),null);
var bullet_44340 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43502_44338,(1),null);
var seq__43505_44341 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__43510_44342 = null;
var count__43511_44343 = (0);
var i__43512_44344 = (0);
while(true){
if((i__43512_44344 < count__43511_44343)){
var vec__43547_44345 = chunk__43510_44342.cljs$core$IIndexed$_nth$arity$2(null, i__43512_44344);
var base_tribe_id_44346 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43547_44345,(0),null);
var base_tribe_44347 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43547_44345,(1),null);
var seq__43513_44348 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44347));
var chunk__43514_44349 = null;
var count__43515_44350 = (0);
var i__43516_44351 = (0);
while(true){
if((i__43516_44351 < count__43515_44350)){
var vec__43556_44352 = chunk__43514_44349.cljs$core$IIndexed$_nth$arity$2(null, i__43516_44351);
var base_id_44353 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43556_44352,(0),null);
var base_44354 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43556_44352,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44346,bullet_tribe_id_44332)){
var dx_44355 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44354,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44356 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44354,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44355 < (60))) && ((dy_44356 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44346,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44353,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43513_44348,chunk__43514_44349,count__43515_44350,i__43516_44351,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44355,dy_44356,vec__43556_44352,base_id_44353,base_44354,vec__43547_44345,base_tribe_id_44346,base_tribe_44347,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43513_44348,chunk__43514_44349,count__43515_44350,i__43516_44351,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44355,dy_44356,vec__43556_44352,base_id_44353,base_44354,vec__43547_44345,base_tribe_id_44346,base_tribe_44347,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));
} else {
}
} else {
}


var G__44357 = seq__43513_44348;
var G__44358 = chunk__43514_44349;
var G__44359 = count__43515_44350;
var G__44360 = (i__43516_44351 + (1));
seq__43513_44348 = G__44357;
chunk__43514_44349 = G__44358;
count__43515_44350 = G__44359;
i__43516_44351 = G__44360;
continue;
} else {
var temp__5823__auto___44361__$1 = cljs.core.seq(seq__43513_44348);
if(temp__5823__auto___44361__$1){
var seq__43513_44362__$1 = temp__5823__auto___44361__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43513_44362__$1)){
var c__5525__auto___44363 = cljs.core.chunk_first(seq__43513_44362__$1);
var G__44364 = cljs.core.chunk_rest(seq__43513_44362__$1);
var G__44365 = c__5525__auto___44363;
var G__44366 = cljs.core.count(c__5525__auto___44363);
var G__44367 = (0);
seq__43513_44348 = G__44364;
chunk__43514_44349 = G__44365;
count__43515_44350 = G__44366;
i__43516_44351 = G__44367;
continue;
} else {
var vec__43559_44368 = cljs.core.first(seq__43513_44362__$1);
var base_id_44369 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43559_44368,(0),null);
var base_44370 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43559_44368,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44346,bullet_tribe_id_44332)){
var dx_44371 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44370,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44372 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44370,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44371 < (60))) && ((dy_44372 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44346,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44369,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43513_44348,chunk__43514_44349,count__43515_44350,i__43516_44351,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44371,dy_44372,vec__43559_44368,base_id_44369,base_44370,seq__43513_44362__$1,temp__5823__auto___44361__$1,vec__43547_44345,base_tribe_id_44346,base_tribe_44347,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43513_44348,chunk__43514_44349,count__43515_44350,i__43516_44351,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44371,dy_44372,vec__43559_44368,base_id_44369,base_44370,seq__43513_44362__$1,temp__5823__auto___44361__$1,vec__43547_44345,base_tribe_id_44346,base_tribe_44347,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));
} else {
}
} else {
}


var G__44373 = cljs.core.next(seq__43513_44362__$1);
var G__44374 = null;
var G__44375 = (0);
var G__44376 = (0);
seq__43513_44348 = G__44373;
chunk__43514_44349 = G__44374;
count__43515_44350 = G__44375;
i__43516_44351 = G__44376;
continue;
}
} else {
}
}
break;
}

var G__44377 = seq__43505_44341;
var G__44378 = chunk__43510_44342;
var G__44379 = count__43511_44343;
var G__44380 = (i__43512_44344 + (1));
seq__43505_44341 = G__44377;
chunk__43510_44342 = G__44378;
count__43511_44343 = G__44379;
i__43512_44344 = G__44380;
continue;
} else {
var temp__5823__auto___44381__$1 = cljs.core.seq(seq__43505_44341);
if(temp__5823__auto___44381__$1){
var seq__43505_44382__$1 = temp__5823__auto___44381__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43505_44382__$1)){
var c__5525__auto___44383 = cljs.core.chunk_first(seq__43505_44382__$1);
var G__44384 = cljs.core.chunk_rest(seq__43505_44382__$1);
var G__44385 = c__5525__auto___44383;
var G__44386 = cljs.core.count(c__5525__auto___44383);
var G__44387 = (0);
seq__43505_44341 = G__44384;
chunk__43510_44342 = G__44385;
count__43511_44343 = G__44386;
i__43512_44344 = G__44387;
continue;
} else {
var vec__43562_44388 = cljs.core.first(seq__43505_44382__$1);
var base_tribe_id_44389 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43562_44388,(0),null);
var base_tribe_44390 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43562_44388,(1),null);
var seq__43506_44391 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44390));
var chunk__43507_44392 = null;
var count__43508_44393 = (0);
var i__43509_44394 = (0);
while(true){
if((i__43509_44394 < count__43508_44393)){
var vec__43571_44395 = chunk__43507_44392.cljs$core$IIndexed$_nth$arity$2(null, i__43509_44394);
var base_id_44396 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43571_44395,(0),null);
var base_44397 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43571_44395,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44389,bullet_tribe_id_44332)){
var dx_44398 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44397,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44399 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44397,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44398 < (60))) && ((dy_44399 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44389,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44396,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43506_44391,chunk__43507_44392,count__43508_44393,i__43509_44394,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44398,dy_44399,vec__43571_44395,base_id_44396,base_44397,vec__43562_44388,base_tribe_id_44389,base_tribe_44390,seq__43505_44382__$1,temp__5823__auto___44381__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43506_44391,chunk__43507_44392,count__43508_44393,i__43509_44394,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44398,dy_44399,vec__43571_44395,base_id_44396,base_44397,vec__43562_44388,base_tribe_id_44389,base_tribe_44390,seq__43505_44382__$1,temp__5823__auto___44381__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));
} else {
}
} else {
}


var G__44400 = seq__43506_44391;
var G__44401 = chunk__43507_44392;
var G__44402 = count__43508_44393;
var G__44403 = (i__43509_44394 + (1));
seq__43506_44391 = G__44400;
chunk__43507_44392 = G__44401;
count__43508_44393 = G__44402;
i__43509_44394 = G__44403;
continue;
} else {
var temp__5823__auto___44404__$2 = cljs.core.seq(seq__43506_44391);
if(temp__5823__auto___44404__$2){
var seq__43506_44405__$1 = temp__5823__auto___44404__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43506_44405__$1)){
var c__5525__auto___44406 = cljs.core.chunk_first(seq__43506_44405__$1);
var G__44407 = cljs.core.chunk_rest(seq__43506_44405__$1);
var G__44408 = c__5525__auto___44406;
var G__44409 = cljs.core.count(c__5525__auto___44406);
var G__44410 = (0);
seq__43506_44391 = G__44407;
chunk__43507_44392 = G__44408;
count__43508_44393 = G__44409;
i__43509_44394 = G__44410;
continue;
} else {
var vec__43574_44411 = cljs.core.first(seq__43506_44405__$1);
var base_id_44412 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43574_44411,(0),null);
var base_44413 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43574_44411,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44389,bullet_tribe_id_44332)){
var dx_44414 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44413,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44415 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44413,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44414 < (60))) && ((dy_44415 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44389,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44412,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43506_44391,chunk__43507_44392,count__43508_44393,i__43509_44394,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44414,dy_44415,vec__43574_44411,base_id_44412,base_44413,seq__43506_44405__$1,temp__5823__auto___44404__$2,vec__43562_44388,base_tribe_id_44389,base_tribe_44390,seq__43505_44382__$1,temp__5823__auto___44381__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43506_44391,chunk__43507_44392,count__43508_44393,i__43509_44394,seq__43505_44341,chunk__43510_44342,count__43511_44343,i__43512_44344,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44414,dy_44415,vec__43574_44411,base_id_44412,base_44413,seq__43506_44405__$1,temp__5823__auto___44404__$2,vec__43562_44388,base_tribe_id_44389,base_tribe_44390,seq__43505_44382__$1,temp__5823__auto___44381__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));
} else {
}
} else {
}


var G__44416 = cljs.core.next(seq__43506_44405__$1);
var G__44417 = null;
var G__44418 = (0);
var G__44419 = (0);
seq__43506_44391 = G__44416;
chunk__43507_44392 = G__44417;
count__43508_44393 = G__44418;
i__43509_44394 = G__44419;
continue;
}
} else {
}
}
break;
}

var G__44420 = cljs.core.next(seq__43505_44382__$1);
var G__44421 = null;
var G__44422 = (0);
var G__44423 = (0);
seq__43505_44341 = G__44420;
chunk__43510_44342 = G__44421;
count__43511_44343 = G__44422;
i__43512_44344 = G__44423;
continue;
}
} else {
}
}
break;
}

var seq__43577_44424 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__43582_44425 = null;
var count__43583_44426 = (0);
var i__43584_44427 = (0);
while(true){
if((i__43584_44427 < count__43583_44426)){
var vec__43635_44428 = chunk__43582_44425.cljs$core$IIndexed$_nth$arity$2(null, i__43584_44427);
var ship_tribe_id_44429 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43635_44428,(0),null);
var ship_tribe_44430 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43635_44428,(1),null);
var seq__43585_44431 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44430));
var chunk__43586_44432 = null;
var count__43587_44433 = (0);
var i__43588_44434 = (0);
while(true){
if((i__43588_44434 < count__43587_44433)){
var vec__43648_44435 = chunk__43586_44432.cljs$core$IIndexed$_nth$arity$2(null, i__43588_44434);
var ship_id_44436 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43648_44435,(0),null);
var ship_44437 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43648_44435,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44429,bullet_tribe_id_44332)){
var dx_44438 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44437,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44439 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44437,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44438 < (60))) && ((dy_44439 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44436,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));

var G__43651_44440 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43651_44441__$1 = (((G__43651_44440 instanceof cljs.core.Keyword))?G__43651_44440.fqn:null);
switch (G__43651_44441__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43651_44440,G__43651_44441__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43651_44440,G__43651_44441__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43651_44440,G__43651_44441__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43651_44440,G__43651_44441__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43652_44443 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43652_44444__$1 = (((G__43652_44443 instanceof cljs.core.Keyword))?G__43652_44443.fqn:null);
switch (G__43652_44444__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44429], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43652_44443,G__43652_44444__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43652_44443,G__43652_44444__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44429], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43652_44443,G__43652_44444__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43652_44443,G__43652_44444__$1,dx_44438,dy_44439,vec__43648_44435,ship_id_44436,ship_44437,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44446 = seq__43585_44431;
var G__44447 = chunk__43586_44432;
var G__44448 = count__43587_44433;
var G__44449 = (i__43588_44434 + (1));
seq__43585_44431 = G__44446;
chunk__43586_44432 = G__44447;
count__43587_44433 = G__44448;
i__43588_44434 = G__44449;
continue;
} else {
var temp__5823__auto___44450__$1 = cljs.core.seq(seq__43585_44431);
if(temp__5823__auto___44450__$1){
var seq__43585_44451__$1 = temp__5823__auto___44450__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43585_44451__$1)){
var c__5525__auto___44452 = cljs.core.chunk_first(seq__43585_44451__$1);
var G__44453 = cljs.core.chunk_rest(seq__43585_44451__$1);
var G__44454 = c__5525__auto___44452;
var G__44455 = cljs.core.count(c__5525__auto___44452);
var G__44456 = (0);
seq__43585_44431 = G__44453;
chunk__43586_44432 = G__44454;
count__43587_44433 = G__44455;
i__43588_44434 = G__44456;
continue;
} else {
var vec__43653_44457 = cljs.core.first(seq__43585_44451__$1);
var ship_id_44458 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43653_44457,(0),null);
var ship_44459 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43653_44457,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44429,bullet_tribe_id_44332)){
var dx_44461 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44459,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44462 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44459,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44461 < (60))) && ((dy_44462 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44458,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));

var G__43656_44466 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43656_44467__$1 = (((G__43656_44466 instanceof cljs.core.Keyword))?G__43656_44466.fqn:null);
switch (G__43656_44467__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43656_44466,G__43656_44467__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43656_44466,G__43656_44467__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44429,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43656_44466,G__43656_44467__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43656_44466,G__43656_44467__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43657_44469 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43657_44470__$1 = (((G__43657_44469 instanceof cljs.core.Keyword))?G__43657_44469.fqn:null);
switch (G__43657_44470__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44429], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43657_44469,G__43657_44470__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43657_44469,G__43657_44470__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44429], null),((function (seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43657_44469,G__43657_44470__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43585_44431,chunk__43586_44432,count__43587_44433,i__43588_44434,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43657_44469,G__43657_44470__$1,dx_44461,dy_44462,vec__43653_44457,ship_id_44458,ship_44459,seq__43585_44451__$1,temp__5823__auto___44450__$1,vec__43635_44428,ship_tribe_id_44429,ship_tribe_44430,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44476 = cljs.core.next(seq__43585_44451__$1);
var G__44477 = null;
var G__44478 = (0);
var G__44479 = (0);
seq__43585_44431 = G__44476;
chunk__43586_44432 = G__44477;
count__43587_44433 = G__44478;
i__43588_44434 = G__44479;
continue;
}
} else {
}
}
break;
}

var G__44480 = seq__43577_44424;
var G__44481 = chunk__43582_44425;
var G__44482 = count__43583_44426;
var G__44483 = (i__43584_44427 + (1));
seq__43577_44424 = G__44480;
chunk__43582_44425 = G__44481;
count__43583_44426 = G__44482;
i__43584_44427 = G__44483;
continue;
} else {
var temp__5823__auto___44484__$1 = cljs.core.seq(seq__43577_44424);
if(temp__5823__auto___44484__$1){
var seq__43577_44485__$1 = temp__5823__auto___44484__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43577_44485__$1)){
var c__5525__auto___44486 = cljs.core.chunk_first(seq__43577_44485__$1);
var G__44487 = cljs.core.chunk_rest(seq__43577_44485__$1);
var G__44488 = c__5525__auto___44486;
var G__44489 = cljs.core.count(c__5525__auto___44486);
var G__44490 = (0);
seq__43577_44424 = G__44487;
chunk__43582_44425 = G__44488;
count__43583_44426 = G__44489;
i__43584_44427 = G__44490;
continue;
} else {
var vec__43658_44491 = cljs.core.first(seq__43577_44485__$1);
var ship_tribe_id_44492 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43658_44491,(0),null);
var ship_tribe_44493 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43658_44491,(1),null);
var seq__43578_44494 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44493));
var chunk__43579_44495 = null;
var count__43580_44496 = (0);
var i__43581_44497 = (0);
while(true){
if((i__43581_44497 < count__43580_44496)){
var vec__43671_44498 = chunk__43579_44495.cljs$core$IIndexed$_nth$arity$2(null, i__43581_44497);
var ship_id_44499 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43671_44498,(0),null);
var ship_44500 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43671_44498,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44492,bullet_tribe_id_44332)){
var dx_44501 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44500,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44502 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44500,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44501 < (60))) && ((dy_44502 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44499,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));

var G__43674_44507 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43674_44508__$1 = (((G__43674_44507 instanceof cljs.core.Keyword))?G__43674_44507.fqn:null);
switch (G__43674_44508__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43674_44507,G__43674_44508__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43674_44507,G__43674_44508__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43674_44507,G__43674_44508__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43674_44507,G__43674_44508__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43675_44510 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43675_44511__$1 = (((G__43675_44510 instanceof cljs.core.Keyword))?G__43675_44510.fqn:null);
switch (G__43675_44511__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44492], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43675_44510,G__43675_44511__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43675_44510,G__43675_44511__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44492], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43675_44510,G__43675_44511__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43675_44510,G__43675_44511__$1,dx_44501,dy_44502,vec__43671_44498,ship_id_44499,ship_44500,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44513 = seq__43578_44494;
var G__44514 = chunk__43579_44495;
var G__44515 = count__43580_44496;
var G__44516 = (i__43581_44497 + (1));
seq__43578_44494 = G__44513;
chunk__43579_44495 = G__44514;
count__43580_44496 = G__44515;
i__43581_44497 = G__44516;
continue;
} else {
var temp__5823__auto___44517__$2 = cljs.core.seq(seq__43578_44494);
if(temp__5823__auto___44517__$2){
var seq__43578_44518__$1 = temp__5823__auto___44517__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43578_44518__$1)){
var c__5525__auto___44519 = cljs.core.chunk_first(seq__43578_44518__$1);
var G__44520 = cljs.core.chunk_rest(seq__43578_44518__$1);
var G__44521 = c__5525__auto___44519;
var G__44522 = cljs.core.count(c__5525__auto___44519);
var G__44523 = (0);
seq__43578_44494 = G__44520;
chunk__43579_44495 = G__44521;
count__43580_44496 = G__44522;
i__43581_44497 = G__44523;
continue;
} else {
var vec__43676_44525 = cljs.core.first(seq__43578_44518__$1);
var ship_id_44526 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43676_44525,(0),null);
var ship_44527 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43676_44525,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44492,bullet_tribe_id_44332)){
var dx_44531 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44527,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44532 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44340,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44527,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44531 < (60))) && ((dy_44532 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44526,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44339], 0));

var G__43679_44544 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43679_44545__$1 = (((G__43679_44544 instanceof cljs.core.Keyword))?G__43679_44544.fqn:null);
switch (G__43679_44545__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43679_44544,G__43679_44545__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43679_44544,G__43679_44545__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44492,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43679_44544,G__43679_44545__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43679_44544,G__43679_44545__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43680_44556 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43680_44557__$1 = (((G__43680_44556 instanceof cljs.core.Keyword))?G__43680_44556.fqn:null);
switch (G__43680_44557__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44492], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43680_44556,G__43680_44557__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43680_44556,G__43680_44557__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44492], null),((function (seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43680_44556,G__43680_44557__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43578_44494,chunk__43579_44495,count__43580_44496,i__43581_44497,seq__43577_44424,chunk__43582_44425,count__43583_44426,i__43584_44427,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43680_44556,G__43680_44557__$1,dx_44531,dy_44532,vec__43676_44525,ship_id_44526,ship_44527,seq__43578_44518__$1,temp__5823__auto___44517__$2,vec__43658_44491,ship_tribe_id_44492,ship_tribe_44493,seq__43577_44485__$1,temp__5823__auto___44484__$1,vec__43502_44338,bullet_id_44339,bullet_44340,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44559 = cljs.core.next(seq__43578_44518__$1);
var G__44560 = null;
var G__44561 = (0);
var G__44562 = (0);
seq__43578_44494 = G__44559;
chunk__43579_44495 = G__44560;
count__43580_44496 = G__44561;
i__43581_44497 = G__44562;
continue;
}
} else {
}
}
break;
}

var G__44563 = cljs.core.next(seq__43577_44485__$1);
var G__44564 = null;
var G__44565 = (0);
var G__44566 = (0);
seq__43577_44424 = G__44563;
chunk__43582_44425 = G__44564;
count__43583_44426 = G__44565;
i__43584_44427 = G__44566;
continue;
}
} else {
}
}
break;
}


var G__44567 = seq__35463_44334;
var G__44568 = chunk__35464_44335;
var G__44569 = count__35465_44336;
var G__44570 = (i__35466_44337 + (1));
seq__35463_44334 = G__44567;
chunk__35464_44335 = G__44568;
count__35465_44336 = G__44569;
i__35466_44337 = G__44570;
continue;
} else {
var temp__5823__auto___44571__$1 = cljs.core.seq(seq__35463_44334);
if(temp__5823__auto___44571__$1){
var seq__35463_44572__$1 = temp__5823__auto___44571__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35463_44572__$1)){
var c__5525__auto___44573 = cljs.core.chunk_first(seq__35463_44572__$1);
var G__44574 = cljs.core.chunk_rest(seq__35463_44572__$1);
var G__44575 = c__5525__auto___44573;
var G__44576 = cljs.core.count(c__5525__auto___44573);
var G__44577 = (0);
seq__35463_44334 = G__44574;
chunk__35464_44335 = G__44575;
count__35465_44336 = G__44576;
i__35466_44337 = G__44577;
continue;
} else {
var vec__43681_44578 = cljs.core.first(seq__35463_44572__$1);
var bullet_id_44579 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43681_44578,(0),null);
var bullet_44580 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43681_44578,(1),null);
var seq__43684_44581 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__43689_44582 = null;
var count__43690_44583 = (0);
var i__43691_44584 = (0);
while(true){
if((i__43691_44584 < count__43690_44583)){
var vec__43726_44585 = chunk__43689_44582.cljs$core$IIndexed$_nth$arity$2(null, i__43691_44584);
var base_tribe_id_44586 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43726_44585,(0),null);
var base_tribe_44587 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43726_44585,(1),null);
var seq__43692_44588 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44587));
var chunk__43693_44589 = null;
var count__43694_44590 = (0);
var i__43695_44591 = (0);
while(true){
if((i__43695_44591 < count__43694_44590)){
var vec__43735_44592 = chunk__43693_44589.cljs$core$IIndexed$_nth$arity$2(null, i__43695_44591);
var base_id_44593 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43735_44592,(0),null);
var base_44594 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43735_44592,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44586,bullet_tribe_id_44332)){
var dx_44595 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44594,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44596 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44594,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44595 < (60))) && ((dy_44596 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44586,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44593,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43692_44588,chunk__43693_44589,count__43694_44590,i__43695_44591,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44595,dy_44596,vec__43735_44592,base_id_44593,base_44594,vec__43726_44585,base_tribe_id_44586,base_tribe_44587,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43692_44588,chunk__43693_44589,count__43694_44590,i__43695_44591,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44595,dy_44596,vec__43735_44592,base_id_44593,base_44594,vec__43726_44585,base_tribe_id_44586,base_tribe_44587,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));
} else {
}
} else {
}


var G__44597 = seq__43692_44588;
var G__44598 = chunk__43693_44589;
var G__44599 = count__43694_44590;
var G__44600 = (i__43695_44591 + (1));
seq__43692_44588 = G__44597;
chunk__43693_44589 = G__44598;
count__43694_44590 = G__44599;
i__43695_44591 = G__44600;
continue;
} else {
var temp__5823__auto___44601__$2 = cljs.core.seq(seq__43692_44588);
if(temp__5823__auto___44601__$2){
var seq__43692_44602__$1 = temp__5823__auto___44601__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43692_44602__$1)){
var c__5525__auto___44603 = cljs.core.chunk_first(seq__43692_44602__$1);
var G__44604 = cljs.core.chunk_rest(seq__43692_44602__$1);
var G__44605 = c__5525__auto___44603;
var G__44606 = cljs.core.count(c__5525__auto___44603);
var G__44607 = (0);
seq__43692_44588 = G__44604;
chunk__43693_44589 = G__44605;
count__43694_44590 = G__44606;
i__43695_44591 = G__44607;
continue;
} else {
var vec__43738_44608 = cljs.core.first(seq__43692_44602__$1);
var base_id_44609 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43738_44608,(0),null);
var base_44610 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43738_44608,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44586,bullet_tribe_id_44332)){
var dx_44611 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44610,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44612 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44610,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44611 < (60))) && ((dy_44612 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44586,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44609,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43692_44588,chunk__43693_44589,count__43694_44590,i__43695_44591,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44611,dy_44612,vec__43738_44608,base_id_44609,base_44610,seq__43692_44602__$1,temp__5823__auto___44601__$2,vec__43726_44585,base_tribe_id_44586,base_tribe_44587,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43692_44588,chunk__43693_44589,count__43694_44590,i__43695_44591,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44611,dy_44612,vec__43738_44608,base_id_44609,base_44610,seq__43692_44602__$1,temp__5823__auto___44601__$2,vec__43726_44585,base_tribe_id_44586,base_tribe_44587,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));
} else {
}
} else {
}


var G__44613 = cljs.core.next(seq__43692_44602__$1);
var G__44614 = null;
var G__44615 = (0);
var G__44616 = (0);
seq__43692_44588 = G__44613;
chunk__43693_44589 = G__44614;
count__43694_44590 = G__44615;
i__43695_44591 = G__44616;
continue;
}
} else {
}
}
break;
}

var G__44617 = seq__43684_44581;
var G__44618 = chunk__43689_44582;
var G__44619 = count__43690_44583;
var G__44620 = (i__43691_44584 + (1));
seq__43684_44581 = G__44617;
chunk__43689_44582 = G__44618;
count__43690_44583 = G__44619;
i__43691_44584 = G__44620;
continue;
} else {
var temp__5823__auto___44621__$2 = cljs.core.seq(seq__43684_44581);
if(temp__5823__auto___44621__$2){
var seq__43684_44622__$1 = temp__5823__auto___44621__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43684_44622__$1)){
var c__5525__auto___44623 = cljs.core.chunk_first(seq__43684_44622__$1);
var G__44625 = cljs.core.chunk_rest(seq__43684_44622__$1);
var G__44626 = c__5525__auto___44623;
var G__44627 = cljs.core.count(c__5525__auto___44623);
var G__44628 = (0);
seq__43684_44581 = G__44625;
chunk__43689_44582 = G__44626;
count__43690_44583 = G__44627;
i__43691_44584 = G__44628;
continue;
} else {
var vec__43741_44632 = cljs.core.first(seq__43684_44622__$1);
var base_tribe_id_44633 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43741_44632,(0),null);
var base_tribe_44634 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43741_44632,(1),null);
var seq__43685_44635 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_44634));
var chunk__43686_44636 = null;
var count__43687_44637 = (0);
var i__43688_44638 = (0);
while(true){
if((i__43688_44638 < count__43687_44637)){
var vec__43750_44639 = chunk__43686_44636.cljs$core$IIndexed$_nth$arity$2(null, i__43688_44638);
var base_id_44640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43750_44639,(0),null);
var base_44641 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43750_44639,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44633,bullet_tribe_id_44332)){
var dx_44642 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44641,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44643 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44641,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44642 < (60))) && ((dy_44643 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44633,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44640,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43685_44635,chunk__43686_44636,count__43687_44637,i__43688_44638,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44642,dy_44643,vec__43750_44639,base_id_44640,base_44641,vec__43741_44632,base_tribe_id_44633,base_tribe_44634,seq__43684_44622__$1,temp__5823__auto___44621__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43685_44635,chunk__43686_44636,count__43687_44637,i__43688_44638,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44642,dy_44643,vec__43750_44639,base_id_44640,base_44641,vec__43741_44632,base_tribe_id_44633,base_tribe_44634,seq__43684_44622__$1,temp__5823__auto___44621__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));
} else {
}
} else {
}


var G__44656 = seq__43685_44635;
var G__44657 = chunk__43686_44636;
var G__44658 = count__43687_44637;
var G__44659 = (i__43688_44638 + (1));
seq__43685_44635 = G__44656;
chunk__43686_44636 = G__44657;
count__43687_44637 = G__44658;
i__43688_44638 = G__44659;
continue;
} else {
var temp__5823__auto___44660__$3 = cljs.core.seq(seq__43685_44635);
if(temp__5823__auto___44660__$3){
var seq__43685_44661__$1 = temp__5823__auto___44660__$3;
if(cljs.core.chunked_seq_QMARK_(seq__43685_44661__$1)){
var c__5525__auto___44666 = cljs.core.chunk_first(seq__43685_44661__$1);
var G__44671 = cljs.core.chunk_rest(seq__43685_44661__$1);
var G__44672 = c__5525__auto___44666;
var G__44673 = cljs.core.count(c__5525__auto___44666);
var G__44674 = (0);
seq__43685_44635 = G__44671;
chunk__43686_44636 = G__44672;
count__43687_44637 = G__44673;
i__43688_44638 = G__44674;
continue;
} else {
var vec__43753_44675 = cljs.core.first(seq__43685_44661__$1);
var base_id_44676 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43753_44675,(0),null);
var base_44677 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43753_44675,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(base_tribe_id_44633,bullet_tribe_id_44332)){
var dx_44681 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44677,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44682 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_44677,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44681 < (60))) && ((dy_44682 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_44633,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_44676,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43685_44635,chunk__43686_44636,count__43687_44637,i__43688_44638,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44681,dy_44682,vec__43753_44675,base_id_44676,base_44677,seq__43685_44661__$1,temp__5823__auto___44660__$3,vec__43741_44632,base_tribe_id_44633,base_tribe_44634,seq__43684_44622__$1,temp__5823__auto___44621__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35436_SHARP_){
return ((function (){var or__5002__auto__ = p1__35436_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.1);
});})(seq__43685_44635,chunk__43686_44636,count__43687_44637,i__43688_44638,seq__43684_44581,chunk__43689_44582,count__43690_44583,i__43691_44584,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44681,dy_44682,vec__43753_44675,base_id_44676,base_44677,seq__43685_44661__$1,temp__5823__auto___44660__$3,vec__43741_44632,base_tribe_id_44633,base_tribe_44634,seq__43684_44622__$1,temp__5823__auto___44621__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));
} else {
}
} else {
}


var G__44683 = cljs.core.next(seq__43685_44661__$1);
var G__44684 = null;
var G__44686 = (0);
var G__44687 = (0);
seq__43685_44635 = G__44683;
chunk__43686_44636 = G__44684;
count__43687_44637 = G__44686;
i__43688_44638 = G__44687;
continue;
}
} else {
}
}
break;
}

var G__44688 = cljs.core.next(seq__43684_44622__$1);
var G__44689 = null;
var G__44690 = (0);
var G__44691 = (0);
seq__43684_44581 = G__44688;
chunk__43689_44582 = G__44689;
count__43690_44583 = G__44690;
i__43691_44584 = G__44691;
continue;
}
} else {
}
}
break;
}

var seq__43756_44692 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__43761_44693 = null;
var count__43762_44694 = (0);
var i__43763_44695 = (0);
while(true){
if((i__43763_44695 < count__43762_44694)){
var vec__43814_44696 = chunk__43761_44693.cljs$core$IIndexed$_nth$arity$2(null, i__43763_44695);
var ship_tribe_id_44697 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43814_44696,(0),null);
var ship_tribe_44698 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43814_44696,(1),null);
var seq__43764_44699 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44698));
var chunk__43765_44700 = null;
var count__43766_44701 = (0);
var i__43767_44702 = (0);
while(true){
if((i__43767_44702 < count__43766_44701)){
var vec__43827_44703 = chunk__43765_44700.cljs$core$IIndexed$_nth$arity$2(null, i__43767_44702);
var ship_id_44704 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43827_44703,(0),null);
var ship_44705 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43827_44703,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44697,bullet_tribe_id_44332)){
var dx_44706 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44705,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44707 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44705,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44706 < (60))) && ((dy_44707 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44704,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));

var G__43830_44718 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43830_44719__$1 = (((G__43830_44718 instanceof cljs.core.Keyword))?G__43830_44718.fqn:null);
switch (G__43830_44719__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43830_44718,G__43830_44719__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43830_44718,G__43830_44719__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43830_44718,G__43830_44719__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43830_44718,G__43830_44719__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43831_44721 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43831_44722__$1 = (((G__43831_44721 instanceof cljs.core.Keyword))?G__43831_44721.fqn:null);
switch (G__43831_44722__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44697], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43831_44721,G__43831_44722__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43831_44721,G__43831_44722__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44697], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43831_44721,G__43831_44722__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43831_44721,G__43831_44722__$1,dx_44706,dy_44707,vec__43827_44703,ship_id_44704,ship_44705,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44727 = seq__43764_44699;
var G__44728 = chunk__43765_44700;
var G__44729 = count__43766_44701;
var G__44730 = (i__43767_44702 + (1));
seq__43764_44699 = G__44727;
chunk__43765_44700 = G__44728;
count__43766_44701 = G__44729;
i__43767_44702 = G__44730;
continue;
} else {
var temp__5823__auto___44731__$2 = cljs.core.seq(seq__43764_44699);
if(temp__5823__auto___44731__$2){
var seq__43764_44732__$1 = temp__5823__auto___44731__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43764_44732__$1)){
var c__5525__auto___44733 = cljs.core.chunk_first(seq__43764_44732__$1);
var G__44734 = cljs.core.chunk_rest(seq__43764_44732__$1);
var G__44735 = c__5525__auto___44733;
var G__44736 = cljs.core.count(c__5525__auto___44733);
var G__44737 = (0);
seq__43764_44699 = G__44734;
chunk__43765_44700 = G__44735;
count__43766_44701 = G__44736;
i__43767_44702 = G__44737;
continue;
} else {
var vec__43832_44738 = cljs.core.first(seq__43764_44732__$1);
var ship_id_44739 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43832_44738,(0),null);
var ship_44740 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43832_44738,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44697,bullet_tribe_id_44332)){
var dx_44744 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44740,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44746 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44740,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44744 < (60))) && ((dy_44746 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44739,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));

var G__43835_44751 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43835_44752__$1 = (((G__43835_44751 instanceof cljs.core.Keyword))?G__43835_44751.fqn:null);
switch (G__43835_44752__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43835_44751,G__43835_44752__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43835_44751,G__43835_44752__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44697,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43835_44751,G__43835_44752__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43835_44751,G__43835_44752__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43836_44758 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43836_44759__$1 = (((G__43836_44758 instanceof cljs.core.Keyword))?G__43836_44758.fqn:null);
switch (G__43836_44759__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44697], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43836_44758,G__43836_44759__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43836_44758,G__43836_44759__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44697], null),((function (seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43836_44758,G__43836_44759__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43764_44699,chunk__43765_44700,count__43766_44701,i__43767_44702,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43836_44758,G__43836_44759__$1,dx_44744,dy_44746,vec__43832_44738,ship_id_44739,ship_44740,seq__43764_44732__$1,temp__5823__auto___44731__$2,vec__43814_44696,ship_tribe_id_44697,ship_tribe_44698,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44764 = cljs.core.next(seq__43764_44732__$1);
var G__44765 = null;
var G__44766 = (0);
var G__44767 = (0);
seq__43764_44699 = G__44764;
chunk__43765_44700 = G__44765;
count__43766_44701 = G__44766;
i__43767_44702 = G__44767;
continue;
}
} else {
}
}
break;
}

var G__44768 = seq__43756_44692;
var G__44769 = chunk__43761_44693;
var G__44770 = count__43762_44694;
var G__44771 = (i__43763_44695 + (1));
seq__43756_44692 = G__44768;
chunk__43761_44693 = G__44769;
count__43762_44694 = G__44770;
i__43763_44695 = G__44771;
continue;
} else {
var temp__5823__auto___44772__$2 = cljs.core.seq(seq__43756_44692);
if(temp__5823__auto___44772__$2){
var seq__43756_44773__$1 = temp__5823__auto___44772__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43756_44773__$1)){
var c__5525__auto___44774 = cljs.core.chunk_first(seq__43756_44773__$1);
var G__44775 = cljs.core.chunk_rest(seq__43756_44773__$1);
var G__44776 = c__5525__auto___44774;
var G__44777 = cljs.core.count(c__5525__auto___44774);
var G__44778 = (0);
seq__43756_44692 = G__44775;
chunk__43761_44693 = G__44776;
count__43762_44694 = G__44777;
i__43763_44695 = G__44778;
continue;
} else {
var vec__43837_44779 = cljs.core.first(seq__43756_44773__$1);
var ship_tribe_id_44780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43837_44779,(0),null);
var ship_tribe_44781 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43837_44779,(1),null);
var seq__43757_44782 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_44781));
var chunk__43758_44783 = null;
var count__43759_44784 = (0);
var i__43760_44785 = (0);
while(true){
if((i__43760_44785 < count__43759_44784)){
var vec__43850_44786 = chunk__43758_44783.cljs$core$IIndexed$_nth$arity$2(null, i__43760_44785);
var ship_id_44787 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43850_44786,(0),null);
var ship_44788 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43850_44786,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44780,bullet_tribe_id_44332)){
var dx_44789 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44788,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44790 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44788,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44789 < (60))) && ((dy_44790 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44787,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));

var G__43853_44791 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43853_44792__$1 = (((G__43853_44791 instanceof cljs.core.Keyword))?G__43853_44791.fqn:null);
switch (G__43853_44792__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43853_44791,G__43853_44792__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43853_44791,G__43853_44792__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43853_44791,G__43853_44792__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43853_44791,G__43853_44792__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43854_44805 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43854_44806__$1 = (((G__43854_44805 instanceof cljs.core.Keyword))?G__43854_44805.fqn:null);
switch (G__43854_44806__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44780], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43854_44805,G__43854_44806__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43854_44805,G__43854_44806__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44780], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43854_44805,G__43854_44806__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43854_44805,G__43854_44806__$1,dx_44789,dy_44790,vec__43850_44786,ship_id_44787,ship_44788,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44843 = seq__43757_44782;
var G__44844 = chunk__43758_44783;
var G__44845 = count__43759_44784;
var G__44846 = (i__43760_44785 + (1));
seq__43757_44782 = G__44843;
chunk__43758_44783 = G__44844;
count__43759_44784 = G__44845;
i__43760_44785 = G__44846;
continue;
} else {
var temp__5823__auto___44847__$3 = cljs.core.seq(seq__43757_44782);
if(temp__5823__auto___44847__$3){
var seq__43757_44848__$1 = temp__5823__auto___44847__$3;
if(cljs.core.chunked_seq_QMARK_(seq__43757_44848__$1)){
var c__5525__auto___44849 = cljs.core.chunk_first(seq__43757_44848__$1);
var G__44850 = cljs.core.chunk_rest(seq__43757_44848__$1);
var G__44851 = c__5525__auto___44849;
var G__44852 = cljs.core.count(c__5525__auto___44849);
var G__44853 = (0);
seq__43757_44782 = G__44850;
chunk__43758_44783 = G__44851;
count__43759_44784 = G__44852;
i__43760_44785 = G__44853;
continue;
} else {
var vec__43855_44854 = cljs.core.first(seq__43757_44848__$1);
var ship_id_44855 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43855_44854,(0),null);
var ship_44856 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43855_44854,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_44780,bullet_tribe_id_44332)){
var dx_44858 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44856,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null))));
var dy_44859 = cljs.core.abs((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_44580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_44856,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))));
if((((dx_44858 < (60))) && ((dy_44859 < (60))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_44855,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35437_SHARP_){
return ((function (){var or__5002__auto__ = p1__35437_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 1.0;
}
})() - 0.2);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_44579], 0));

var G__43858_44860 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43858_44861__$1 = (((G__43858_44860 instanceof cljs.core.Keyword))?G__43858_44860.fqn:null);
switch (G__43858_44861__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43858_44860,G__43858_44861__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35438_SHARP_){
return ((function (){var or__5002__auto__ = p1__35438_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43858_44860,G__43858_44861__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_44780,new cljs.core.Keyword(null,"standings","standings",-135324241),bullet_tribe_id_44332], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43858_44860,G__43858_44861__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35439_SHARP_){
return ((function (){var or__5002__auto__ = p1__35439_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() - 0.04);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43858_44860,G__43858_44861__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}

var G__43859_44863 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"strategy","strategy",-1471631918)], null));
var G__43859_44864__$1 = (((G__43859_44863 instanceof cljs.core.Keyword))?G__43859_44863.fqn:null);
switch (G__43859_44864__$1) {
case "retaliatory":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44780], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43859_44863,G__43859_44864__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35440_SHARP_){
return ((function (){var or__5002__auto__ = p1__35440_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43859_44863,G__43859_44864__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
case "bully":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),bullet_tribe_id_44332,new cljs.core.Keyword(null,"standings","standings",-135324241),ship_tribe_id_44780], null),((function (seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43859_44863,G__43859_44864__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world){
return (function (p1__35441_SHARP_){
return ((function (){var or__5002__auto__ = p1__35441_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return 0.0;
}
})() + 0.02);
});})(seq__43757_44782,chunk__43758_44783,count__43759_44784,i__43760_44785,seq__43756_44692,chunk__43761_44693,count__43762_44694,i__43763_44695,seq__35463_44334,chunk__35464_44335,count__35465_44336,i__35466_44337,seq__35462_43860,chunk__35467_43861,count__35468_43862,i__35469_43863,G__43859_44863,G__43859_44864__$1,dx_44858,dy_44859,vec__43855_44854,ship_id_44855,ship_44856,seq__43757_44848__$1,temp__5823__auto___44847__$3,vec__43837_44779,ship_tribe_id_44780,ship_tribe_44781,seq__43756_44773__$1,temp__5823__auto___44772__$2,vec__43681_44578,bullet_id_44579,bullet_44580,seq__35463_44572__$1,temp__5823__auto___44571__$1,vec__43141_44331,bullet_tribe_id_44332,bullet_tribe_44333,seq__35462_44325__$1,temp__5823__auto___44324,_BANG_world))
);

break;
default:

}
} else {
}
} else {
}


var G__44868 = cljs.core.next(seq__43757_44848__$1);
var G__44869 = null;
var G__44870 = (0);
var G__44871 = (0);
seq__43757_44782 = G__44868;
chunk__43758_44783 = G__44869;
count__43759_44784 = G__44870;
i__43760_44785 = G__44871;
continue;
}
} else {
}
}
break;
}

var G__44872 = cljs.core.next(seq__43756_44773__$1);
var G__44873 = null;
var G__44874 = (0);
var G__44875 = (0);
seq__43756_44692 = G__44872;
chunk__43761_44693 = G__44873;
count__43762_44694 = G__44874;
i__43763_44695 = G__44875;
continue;
}
} else {
}
}
break;
}


var G__44876 = cljs.core.next(seq__35463_44572__$1);
var G__44877 = null;
var G__44878 = (0);
var G__44879 = (0);
seq__35463_44334 = G__44876;
chunk__35464_44335 = G__44877;
count__35465_44336 = G__44878;
i__35466_44337 = G__44879;
continue;
}
} else {
}
}
break;
}

var G__44880 = cljs.core.next(seq__35462_44325__$1);
var G__44881 = null;
var G__44882 = (0);
var G__44883 = (0);
seq__35462_43860 = G__44880;
chunk__35467_43861 = G__44881;
count__35468_43862 = G__44882;
i__35469_43863 = G__44883;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=game.features.bullet_damage.js.map
