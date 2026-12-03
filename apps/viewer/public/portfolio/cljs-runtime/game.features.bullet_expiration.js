goog.provide('game.features.bullet_expiration');
game.features.bullet_expiration.bullet_expiration = (function game$features$bullet_expiration$bullet_expiration(world,t){
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(world);
var bullet_duration = (2000);
var seq__35483_35857 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__35488_35858 = null;
var count__35489_35859 = (0);
var i__35490_35860 = (0);
while(true){
if((i__35490_35860 < count__35489_35859)){
var vec__35680_35862 = chunk__35488_35858.cljs$core$IIndexed$_nth$arity$2(null, i__35490_35860);
var tribe_id_35863 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35680_35862,(0),null);
var tribe_35864 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35680_35862,(1),null);
var seq__35491_35868 = cljs.core.seq(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_35864));
var chunk__35492_35869 = null;
var count__35493_35870 = (0);
var i__35494_35871 = (0);
while(true){
if((i__35494_35871 < count__35493_35870)){
var vec__35722_35881 = chunk__35492_35869.cljs$core$IIndexed$_nth$arity$2(null, i__35494_35871);
var bullet_id_35882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35722_35881,(0),null);
var bullet_35883 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35722_35881,(1),null);
if((t >= (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_35883,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null)) + bullet_duration))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35863,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_35882], 0));
} else {
}


var G__35898 = seq__35491_35868;
var G__35899 = chunk__35492_35869;
var G__35900 = count__35493_35870;
var G__35901 = (i__35494_35871 + (1));
seq__35491_35868 = G__35898;
chunk__35492_35869 = G__35899;
count__35493_35870 = G__35900;
i__35494_35871 = G__35901;
continue;
} else {
var temp__5823__auto___35905 = cljs.core.seq(seq__35491_35868);
if(temp__5823__auto___35905){
var seq__35491_35910__$1 = temp__5823__auto___35905;
if(cljs.core.chunked_seq_QMARK_(seq__35491_35910__$1)){
var c__5525__auto___35911 = cljs.core.chunk_first(seq__35491_35910__$1);
var G__35915 = cljs.core.chunk_rest(seq__35491_35910__$1);
var G__35916 = c__5525__auto___35911;
var G__35917 = cljs.core.count(c__5525__auto___35911);
var G__35918 = (0);
seq__35491_35868 = G__35915;
chunk__35492_35869 = G__35916;
count__35493_35870 = G__35917;
i__35494_35871 = G__35918;
continue;
} else {
var vec__35741_35925 = cljs.core.first(seq__35491_35910__$1);
var bullet_id_35926 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35741_35925,(0),null);
var bullet_35927 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35741_35925,(1),null);
if((t >= (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_35927,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null)) + bullet_duration))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35863,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_35926], 0));
} else {
}


var G__35932 = cljs.core.next(seq__35491_35910__$1);
var G__35933 = null;
var G__35934 = (0);
var G__35935 = (0);
seq__35491_35868 = G__35932;
chunk__35492_35869 = G__35933;
count__35493_35870 = G__35934;
i__35494_35871 = G__35935;
continue;
}
} else {
}
}
break;
}

var G__35939 = seq__35483_35857;
var G__35940 = chunk__35488_35858;
var G__35941 = count__35489_35859;
var G__35942 = (i__35490_35860 + (1));
seq__35483_35857 = G__35939;
chunk__35488_35858 = G__35940;
count__35489_35859 = G__35941;
i__35490_35860 = G__35942;
continue;
} else {
var temp__5823__auto___35943 = cljs.core.seq(seq__35483_35857);
if(temp__5823__auto___35943){
var seq__35483_35947__$1 = temp__5823__auto___35943;
if(cljs.core.chunked_seq_QMARK_(seq__35483_35947__$1)){
var c__5525__auto___35948 = cljs.core.chunk_first(seq__35483_35947__$1);
var G__35949 = cljs.core.chunk_rest(seq__35483_35947__$1);
var G__35950 = c__5525__auto___35948;
var G__35951 = cljs.core.count(c__5525__auto___35948);
var G__35952 = (0);
seq__35483_35857 = G__35949;
chunk__35488_35858 = G__35950;
count__35489_35859 = G__35951;
i__35490_35860 = G__35952;
continue;
} else {
var vec__35765_35953 = cljs.core.first(seq__35483_35947__$1);
var tribe_id_35954 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35765_35953,(0),null);
var tribe_35955 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35765_35953,(1),null);
var seq__35484_35956 = cljs.core.seq(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe_35955));
var chunk__35485_35957 = null;
var count__35486_35958 = (0);
var i__35487_35959 = (0);
while(true){
if((i__35487_35959 < count__35486_35958)){
var vec__35791_35963 = chunk__35485_35957.cljs$core$IIndexed$_nth$arity$2(null, i__35487_35959);
var bullet_id_35964 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35791_35963,(0),null);
var bullet_35965 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35791_35963,(1),null);
if((t >= (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_35965,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null)) + bullet_duration))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35954,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_35964], 0));
} else {
}


var G__35972 = seq__35484_35956;
var G__35973 = chunk__35485_35957;
var G__35974 = count__35486_35958;
var G__35975 = (i__35487_35959 + (1));
seq__35484_35956 = G__35972;
chunk__35485_35957 = G__35973;
count__35486_35958 = G__35974;
i__35487_35959 = G__35975;
continue;
} else {
var temp__5823__auto___35976__$1 = cljs.core.seq(seq__35484_35956);
if(temp__5823__auto___35976__$1){
var seq__35484_35977__$1 = temp__5823__auto___35976__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35484_35977__$1)){
var c__5525__auto___35978 = cljs.core.chunk_first(seq__35484_35977__$1);
var G__35979 = cljs.core.chunk_rest(seq__35484_35977__$1);
var G__35980 = c__5525__auto___35978;
var G__35981 = cljs.core.count(c__5525__auto___35978);
var G__35982 = (0);
seq__35484_35956 = G__35979;
chunk__35485_35957 = G__35980;
count__35486_35958 = G__35981;
i__35487_35959 = G__35982;
continue;
} else {
var vec__35818_35983 = cljs.core.first(seq__35484_35977__$1);
var bullet_id_35984 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35818_35983,(0),null);
var bullet_35985 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35818_35983,(1),null);
if((t >= (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(bullet_35985,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"t","t",-1397832519)], null)) + bullet_duration))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_35954,new cljs.core.Keyword(null,"bullets","bullets",1734809024)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bullet_id_35984], 0));
} else {
}


var G__36002 = cljs.core.next(seq__35484_35977__$1);
var G__36003 = null;
var G__36004 = (0);
var G__36005 = (0);
seq__35484_35956 = G__36002;
chunk__35485_35957 = G__36003;
count__35486_35958 = G__36004;
i__35487_35959 = G__36005;
continue;
}
} else {
}
}
break;
}

var G__36015 = cljs.core.next(seq__35483_35947__$1);
var G__36016 = null;
var G__36017 = (0);
var G__36018 = (0);
seq__35483_35857 = G__36015;
chunk__35488_35858 = G__36016;
count__35489_35859 = G__36017;
i__35490_35860 = G__36018;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=game.features.bullet_expiration.js.map
