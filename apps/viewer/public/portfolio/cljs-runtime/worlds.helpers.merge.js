goog.provide('worlds.helpers.merge');
worlds.helpers.merge.deep_merge = (function worlds$helpers$merge$deep_merge(var_args){
var args__5732__auto__ = [];
var len__5726__auto___34763 = arguments.length;
var i__5727__auto___34764 = (0);
while(true){
if((i__5727__auto___34764 < len__5726__auto___34763)){
args__5732__auto__.push((arguments[i__5727__auto___34764]));

var G__34765 = (i__5727__auto___34764 + (1));
i__5727__auto___34764 = G__34765;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic = (function (v,vs){
var rec_merge = (function worlds$helpers$merge$rec_merge(v1,v2){
if(((cljs.core.map_QMARK_(v1)) && (cljs.core.map_QMARK_(v2)))){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(worlds.helpers.merge.deep_merge,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([v1,v2], 0));
} else {
return v2;
}
});
if(cljs.core.truth_(cljs.core.some(cljs.core.identity,vs))){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p1__33995_SHARP_,p2__33996_SHARP_){
return rec_merge(p1__33995_SHARP_,p2__33996_SHARP_);
}),v,vs);
} else {
return cljs.core.last(vs);
}
}));

(worlds.helpers.merge.deep_merge.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(worlds.helpers.merge.deep_merge.cljs$lang$applyTo = (function (seq34000){
var G__34001 = cljs.core.first(seq34000);
var seq34000__$1 = cljs.core.next(seq34000);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__34001,seq34000__$1);
}));

worlds.helpers.merge.merge_worlds = (function worlds$helpers$merge$merge_worlds(worlds__$1){
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.first(worlds__$1));
var seq__34037_34766 = cljs.core.seq(cljs.core.rest(worlds__$1));
var chunk__34038_34767 = null;
var count__34039_34768 = (0);
var i__34040_34769 = (0);
while(true){
if((i__34040_34769 < count__34039_34768)){
var u_34770 = chunk__34038_34767.cljs$core$IIndexed$_nth$arity$2(null, i__34040_34769);
var seq__34388_34772 = cljs.core.seq(new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(u_34770));
var chunk__34389_34773 = null;
var count__34390_34774 = (0);
var i__34391_34775 = (0);
while(true){
if((i__34391_34775 < count__34390_34774)){
var vec__34422_34776 = chunk__34389_34773.cljs$core$IIndexed$_nth$arity$2(null, i__34391_34775);
var nav_point_id_34777 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34422_34776,(0),null);
var nav_point_34778 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34422_34776,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),nav_point_id_34777], null),nav_point_34778);


var G__34784 = seq__34388_34772;
var G__34785 = chunk__34389_34773;
var G__34786 = count__34390_34774;
var G__34787 = (i__34391_34775 + (1));
seq__34388_34772 = G__34784;
chunk__34389_34773 = G__34785;
count__34390_34774 = G__34786;
i__34391_34775 = G__34787;
continue;
} else {
var temp__5823__auto___34789 = cljs.core.seq(seq__34388_34772);
if(temp__5823__auto___34789){
var seq__34388_34790__$1 = temp__5823__auto___34789;
if(cljs.core.chunked_seq_QMARK_(seq__34388_34790__$1)){
var c__5525__auto___34791 = cljs.core.chunk_first(seq__34388_34790__$1);
var G__34792 = cljs.core.chunk_rest(seq__34388_34790__$1);
var G__34793 = c__5525__auto___34791;
var G__34794 = cljs.core.count(c__5525__auto___34791);
var G__34795 = (0);
seq__34388_34772 = G__34792;
chunk__34389_34773 = G__34793;
count__34390_34774 = G__34794;
i__34391_34775 = G__34795;
continue;
} else {
var vec__34473_34796 = cljs.core.first(seq__34388_34790__$1);
var nav_point_id_34797 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34473_34796,(0),null);
var nav_point_34798 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34473_34796,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),nav_point_id_34797], null),nav_point_34798);


var G__34799 = cljs.core.next(seq__34388_34790__$1);
var G__34800 = null;
var G__34801 = (0);
var G__34802 = (0);
seq__34388_34772 = G__34799;
chunk__34389_34773 = G__34800;
count__34390_34774 = G__34801;
i__34391_34775 = G__34802;
continue;
}
} else {
}
}
break;
}

var seq__34485_34803 = cljs.core.seq(new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(u_34770));
var chunk__34486_34804 = null;
var count__34487_34805 = (0);
var i__34488_34806 = (0);
while(true){
if((i__34488_34806 < count__34487_34805)){
var vec__34511_34807 = chunk__34486_34804.cljs$core$IIndexed$_nth$arity$2(null, i__34488_34806);
var grade_id_34808 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34511_34807,(0),null);
var grade_34809 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34511_34807,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_34808], null),((function (seq__34485_34803,chunk__34486_34804,count__34487_34805,i__34488_34806,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34511_34807,grade_id_34808,grade_34809,u_34770,_BANG_world){
return (function (p1__34029_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34029_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([grade_34809], 0));
});})(seq__34485_34803,chunk__34486_34804,count__34487_34805,i__34488_34806,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34511_34807,grade_id_34808,grade_34809,u_34770,_BANG_world))
);


var G__34810 = seq__34485_34803;
var G__34811 = chunk__34486_34804;
var G__34812 = count__34487_34805;
var G__34813 = (i__34488_34806 + (1));
seq__34485_34803 = G__34810;
chunk__34486_34804 = G__34811;
count__34487_34805 = G__34812;
i__34488_34806 = G__34813;
continue;
} else {
var temp__5823__auto___34814 = cljs.core.seq(seq__34485_34803);
if(temp__5823__auto___34814){
var seq__34485_34815__$1 = temp__5823__auto___34814;
if(cljs.core.chunked_seq_QMARK_(seq__34485_34815__$1)){
var c__5525__auto___34816 = cljs.core.chunk_first(seq__34485_34815__$1);
var G__34817 = cljs.core.chunk_rest(seq__34485_34815__$1);
var G__34818 = c__5525__auto___34816;
var G__34819 = cljs.core.count(c__5525__auto___34816);
var G__34820 = (0);
seq__34485_34803 = G__34817;
chunk__34486_34804 = G__34818;
count__34487_34805 = G__34819;
i__34488_34806 = G__34820;
continue;
} else {
var vec__34553_34821 = cljs.core.first(seq__34485_34815__$1);
var grade_id_34822 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34553_34821,(0),null);
var grade_34823 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34553_34821,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_34822], null),((function (seq__34485_34803,chunk__34486_34804,count__34487_34805,i__34488_34806,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34553_34821,grade_id_34822,grade_34823,seq__34485_34815__$1,temp__5823__auto___34814,u_34770,_BANG_world){
return (function (p1__34029_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34029_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([grade_34823], 0));
});})(seq__34485_34803,chunk__34486_34804,count__34487_34805,i__34488_34806,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34553_34821,grade_id_34822,grade_34823,seq__34485_34815__$1,temp__5823__auto___34814,u_34770,_BANG_world))
);


var G__34824 = cljs.core.next(seq__34485_34815__$1);
var G__34825 = null;
var G__34826 = (0);
var G__34827 = (0);
seq__34485_34803 = G__34824;
chunk__34486_34804 = G__34825;
count__34487_34805 = G__34826;
i__34488_34806 = G__34827;
continue;
}
} else {
}
}
break;
}

var seq__34566_34828 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(u_34770));
var chunk__34567_34829 = null;
var count__34568_34830 = (0);
var i__34569_34831 = (0);
while(true){
if((i__34569_34831 < count__34568_34830)){
var vec__34596_34832 = chunk__34567_34829.cljs$core$IIndexed$_nth$arity$2(null, i__34569_34831);
var tribe_id_34833 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34596_34832,(0),null);
var tribe_34834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34596_34832,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_34833], null),((function (seq__34566_34828,chunk__34567_34829,count__34568_34830,i__34569_34831,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34596_34832,tribe_id_34833,tribe_34834,u_34770,_BANG_world){
return (function (p1__34030_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34030_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tribe_34834], 0));
});})(seq__34566_34828,chunk__34567_34829,count__34568_34830,i__34569_34831,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34596_34832,tribe_id_34833,tribe_34834,u_34770,_BANG_world))
);


var G__34835 = seq__34566_34828;
var G__34836 = chunk__34567_34829;
var G__34837 = count__34568_34830;
var G__34838 = (i__34569_34831 + (1));
seq__34566_34828 = G__34835;
chunk__34567_34829 = G__34836;
count__34568_34830 = G__34837;
i__34569_34831 = G__34838;
continue;
} else {
var temp__5823__auto___34839 = cljs.core.seq(seq__34566_34828);
if(temp__5823__auto___34839){
var seq__34566_34840__$1 = temp__5823__auto___34839;
if(cljs.core.chunked_seq_QMARK_(seq__34566_34840__$1)){
var c__5525__auto___34841 = cljs.core.chunk_first(seq__34566_34840__$1);
var G__34842 = cljs.core.chunk_rest(seq__34566_34840__$1);
var G__34843 = c__5525__auto___34841;
var G__34844 = cljs.core.count(c__5525__auto___34841);
var G__34845 = (0);
seq__34566_34828 = G__34842;
chunk__34567_34829 = G__34843;
count__34568_34830 = G__34844;
i__34569_34831 = G__34845;
continue;
} else {
var vec__34602_34846 = cljs.core.first(seq__34566_34840__$1);
var tribe_id_34847 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34602_34846,(0),null);
var tribe_34848 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34602_34846,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_34847], null),((function (seq__34566_34828,chunk__34567_34829,count__34568_34830,i__34569_34831,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34602_34846,tribe_id_34847,tribe_34848,seq__34566_34840__$1,temp__5823__auto___34839,u_34770,_BANG_world){
return (function (p1__34030_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34030_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tribe_34848], 0));
});})(seq__34566_34828,chunk__34567_34829,count__34568_34830,i__34569_34831,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34602_34846,tribe_id_34847,tribe_34848,seq__34566_34840__$1,temp__5823__auto___34839,u_34770,_BANG_world))
);


var G__34851 = cljs.core.next(seq__34566_34840__$1);
var G__34852 = null;
var G__34853 = (0);
var G__34854 = (0);
seq__34566_34828 = G__34851;
chunk__34567_34829 = G__34852;
count__34568_34830 = G__34853;
i__34569_34831 = G__34854;
continue;
}
} else {
}
}
break;
}

var seq__34607_34855 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(u_34770,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917)], null)));
var chunk__34608_34856 = null;
var count__34609_34857 = (0);
var i__34610_34858 = (0);
while(true){
if((i__34610_34858 < count__34609_34857)){
var vec__34629_34861 = chunk__34608_34856.cljs$core$IIndexed$_nth$arity$2(null, i__34610_34858);
var circle_id_34862 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34629_34861,(0),null);
var circle_34863 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34629_34861,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917),circle_id_34862], null),circle_34863);


var G__34870 = seq__34607_34855;
var G__34871 = chunk__34608_34856;
var G__34872 = count__34609_34857;
var G__34873 = (i__34610_34858 + (1));
seq__34607_34855 = G__34870;
chunk__34608_34856 = G__34871;
count__34609_34857 = G__34872;
i__34610_34858 = G__34873;
continue;
} else {
var temp__5823__auto___34874 = cljs.core.seq(seq__34607_34855);
if(temp__5823__auto___34874){
var seq__34607_34875__$1 = temp__5823__auto___34874;
if(cljs.core.chunked_seq_QMARK_(seq__34607_34875__$1)){
var c__5525__auto___34876 = cljs.core.chunk_first(seq__34607_34875__$1);
var G__34877 = cljs.core.chunk_rest(seq__34607_34875__$1);
var G__34878 = c__5525__auto___34876;
var G__34879 = cljs.core.count(c__5525__auto___34876);
var G__34880 = (0);
seq__34607_34855 = G__34877;
chunk__34608_34856 = G__34878;
count__34609_34857 = G__34879;
i__34610_34858 = G__34880;
continue;
} else {
var vec__34636_34881 = cljs.core.first(seq__34607_34875__$1);
var circle_id_34882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34636_34881,(0),null);
var circle_34883 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34636_34881,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917),circle_id_34882], null),circle_34883);


var G__34884 = cljs.core.next(seq__34607_34875__$1);
var G__34885 = null;
var G__34886 = (0);
var G__34887 = (0);
seq__34607_34855 = G__34884;
chunk__34608_34856 = G__34885;
count__34609_34857 = G__34886;
i__34610_34858 = G__34887;
continue;
}
} else {
}
}
break;
}


var G__34888 = seq__34037_34766;
var G__34889 = chunk__34038_34767;
var G__34890 = count__34039_34768;
var G__34891 = (i__34040_34769 + (1));
seq__34037_34766 = G__34888;
chunk__34038_34767 = G__34889;
count__34039_34768 = G__34890;
i__34040_34769 = G__34891;
continue;
} else {
var temp__5823__auto___34892 = cljs.core.seq(seq__34037_34766);
if(temp__5823__auto___34892){
var seq__34037_34893__$1 = temp__5823__auto___34892;
if(cljs.core.chunked_seq_QMARK_(seq__34037_34893__$1)){
var c__5525__auto___34894 = cljs.core.chunk_first(seq__34037_34893__$1);
var G__34898 = cljs.core.chunk_rest(seq__34037_34893__$1);
var G__34899 = c__5525__auto___34894;
var G__34900 = cljs.core.count(c__5525__auto___34894);
var G__34901 = (0);
seq__34037_34766 = G__34898;
chunk__34038_34767 = G__34899;
count__34039_34768 = G__34900;
i__34040_34769 = G__34901;
continue;
} else {
var u_34902 = cljs.core.first(seq__34037_34893__$1);
var seq__34648_34903 = cljs.core.seq(new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(u_34902));
var chunk__34649_34904 = null;
var count__34650_34905 = (0);
var i__34651_34906 = (0);
while(true){
if((i__34651_34906 < count__34650_34905)){
var vec__34673_34907 = chunk__34649_34904.cljs$core$IIndexed$_nth$arity$2(null, i__34651_34906);
var nav_point_id_34908 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34673_34907,(0),null);
var nav_point_34909 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34673_34907,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),nav_point_id_34908], null),nav_point_34909);


var G__34910 = seq__34648_34903;
var G__34911 = chunk__34649_34904;
var G__34912 = count__34650_34905;
var G__34913 = (i__34651_34906 + (1));
seq__34648_34903 = G__34910;
chunk__34649_34904 = G__34911;
count__34650_34905 = G__34912;
i__34651_34906 = G__34913;
continue;
} else {
var temp__5823__auto___34915__$1 = cljs.core.seq(seq__34648_34903);
if(temp__5823__auto___34915__$1){
var seq__34648_34917__$1 = temp__5823__auto___34915__$1;
if(cljs.core.chunked_seq_QMARK_(seq__34648_34917__$1)){
var c__5525__auto___34918 = cljs.core.chunk_first(seq__34648_34917__$1);
var G__34919 = cljs.core.chunk_rest(seq__34648_34917__$1);
var G__34920 = c__5525__auto___34918;
var G__34921 = cljs.core.count(c__5525__auto___34918);
var G__34922 = (0);
seq__34648_34903 = G__34919;
chunk__34649_34904 = G__34920;
count__34650_34905 = G__34921;
i__34651_34906 = G__34922;
continue;
} else {
var vec__34682_34923 = cljs.core.first(seq__34648_34917__$1);
var nav_point_id_34924 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34682_34923,(0),null);
var nav_point_34925 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34682_34923,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),nav_point_id_34924], null),nav_point_34925);


var G__34926 = cljs.core.next(seq__34648_34917__$1);
var G__34927 = null;
var G__34928 = (0);
var G__34929 = (0);
seq__34648_34903 = G__34926;
chunk__34649_34904 = G__34927;
count__34650_34905 = G__34928;
i__34651_34906 = G__34929;
continue;
}
} else {
}
}
break;
}

var seq__34685_34930 = cljs.core.seq(new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(u_34902));
var chunk__34686_34931 = null;
var count__34687_34932 = (0);
var i__34688_34933 = (0);
while(true){
if((i__34688_34933 < count__34687_34932)){
var vec__34695_34934 = chunk__34686_34931.cljs$core$IIndexed$_nth$arity$2(null, i__34688_34933);
var grade_id_34935 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34695_34934,(0),null);
var grade_34936 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34695_34934,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_34935], null),((function (seq__34685_34930,chunk__34686_34931,count__34687_34932,i__34688_34933,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34695_34934,grade_id_34935,grade_34936,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world){
return (function (p1__34029_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34029_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([grade_34936], 0));
});})(seq__34685_34930,chunk__34686_34931,count__34687_34932,i__34688_34933,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34695_34934,grade_id_34935,grade_34936,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world))
);


var G__34938 = seq__34685_34930;
var G__34939 = chunk__34686_34931;
var G__34940 = count__34687_34932;
var G__34941 = (i__34688_34933 + (1));
seq__34685_34930 = G__34938;
chunk__34686_34931 = G__34939;
count__34687_34932 = G__34940;
i__34688_34933 = G__34941;
continue;
} else {
var temp__5823__auto___34942__$1 = cljs.core.seq(seq__34685_34930);
if(temp__5823__auto___34942__$1){
var seq__34685_34943__$1 = temp__5823__auto___34942__$1;
if(cljs.core.chunked_seq_QMARK_(seq__34685_34943__$1)){
var c__5525__auto___34944 = cljs.core.chunk_first(seq__34685_34943__$1);
var G__34945 = cljs.core.chunk_rest(seq__34685_34943__$1);
var G__34946 = c__5525__auto___34944;
var G__34947 = cljs.core.count(c__5525__auto___34944);
var G__34948 = (0);
seq__34685_34930 = G__34945;
chunk__34686_34931 = G__34946;
count__34687_34932 = G__34947;
i__34688_34933 = G__34948;
continue;
} else {
var vec__34704_34949 = cljs.core.first(seq__34685_34943__$1);
var grade_id_34950 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34704_34949,(0),null);
var grade_34951 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34704_34949,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_34950], null),((function (seq__34685_34930,chunk__34686_34931,count__34687_34932,i__34688_34933,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34704_34949,grade_id_34950,grade_34951,seq__34685_34943__$1,temp__5823__auto___34942__$1,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world){
return (function (p1__34029_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34029_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([grade_34951], 0));
});})(seq__34685_34930,chunk__34686_34931,count__34687_34932,i__34688_34933,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34704_34949,grade_id_34950,grade_34951,seq__34685_34943__$1,temp__5823__auto___34942__$1,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world))
);


var G__34952 = cljs.core.next(seq__34685_34943__$1);
var G__34953 = null;
var G__34954 = (0);
var G__34955 = (0);
seq__34685_34930 = G__34952;
chunk__34686_34931 = G__34953;
count__34687_34932 = G__34954;
i__34688_34933 = G__34955;
continue;
}
} else {
}
}
break;
}

var seq__34707_34956 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(u_34902));
var chunk__34708_34957 = null;
var count__34709_34958 = (0);
var i__34710_34959 = (0);
while(true){
if((i__34710_34959 < count__34709_34958)){
var vec__34719_34960 = chunk__34708_34957.cljs$core$IIndexed$_nth$arity$2(null, i__34710_34959);
var tribe_id_34961 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34719_34960,(0),null);
var tribe_34962 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34719_34960,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_34961], null),((function (seq__34707_34956,chunk__34708_34957,count__34709_34958,i__34710_34959,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34719_34960,tribe_id_34961,tribe_34962,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world){
return (function (p1__34030_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34030_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tribe_34962], 0));
});})(seq__34707_34956,chunk__34708_34957,count__34709_34958,i__34710_34959,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34719_34960,tribe_id_34961,tribe_34962,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world))
);


var G__34966 = seq__34707_34956;
var G__34967 = chunk__34708_34957;
var G__34968 = count__34709_34958;
var G__34969 = (i__34710_34959 + (1));
seq__34707_34956 = G__34966;
chunk__34708_34957 = G__34967;
count__34709_34958 = G__34968;
i__34710_34959 = G__34969;
continue;
} else {
var temp__5823__auto___34971__$1 = cljs.core.seq(seq__34707_34956);
if(temp__5823__auto___34971__$1){
var seq__34707_34972__$1 = temp__5823__auto___34971__$1;
if(cljs.core.chunked_seq_QMARK_(seq__34707_34972__$1)){
var c__5525__auto___34973 = cljs.core.chunk_first(seq__34707_34972__$1);
var G__34974 = cljs.core.chunk_rest(seq__34707_34972__$1);
var G__34975 = c__5525__auto___34973;
var G__34976 = cljs.core.count(c__5525__auto___34973);
var G__34977 = (0);
seq__34707_34956 = G__34974;
chunk__34708_34957 = G__34975;
count__34709_34958 = G__34976;
i__34710_34959 = G__34977;
continue;
} else {
var vec__34724_34978 = cljs.core.first(seq__34707_34972__$1);
var tribe_id_34979 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34724_34978,(0),null);
var tribe_34980 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34724_34978,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_34979], null),((function (seq__34707_34956,chunk__34708_34957,count__34709_34958,i__34710_34959,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34724_34978,tribe_id_34979,tribe_34980,seq__34707_34972__$1,temp__5823__auto___34971__$1,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world){
return (function (p1__34030_SHARP_){
return worlds.helpers.merge.deep_merge.cljs$core$IFn$_invoke$arity$variadic(p1__34030_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tribe_34980], 0));
});})(seq__34707_34956,chunk__34708_34957,count__34709_34958,i__34710_34959,seq__34037_34766,chunk__34038_34767,count__34039_34768,i__34040_34769,vec__34724_34978,tribe_id_34979,tribe_34980,seq__34707_34972__$1,temp__5823__auto___34971__$1,u_34902,seq__34037_34893__$1,temp__5823__auto___34892,_BANG_world))
);


var G__34981 = cljs.core.next(seq__34707_34972__$1);
var G__34982 = null;
var G__34983 = (0);
var G__34984 = (0);
seq__34707_34956 = G__34981;
chunk__34708_34957 = G__34982;
count__34709_34958 = G__34983;
i__34710_34959 = G__34984;
continue;
}
} else {
}
}
break;
}

var seq__34727_34985 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(u_34902,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917)], null)));
var chunk__34728_34986 = null;
var count__34729_34987 = (0);
var i__34730_34988 = (0);
while(true){
if((i__34730_34988 < count__34729_34987)){
var vec__34741_34989 = chunk__34728_34986.cljs$core$IIndexed$_nth$arity$2(null, i__34730_34988);
var circle_id_34990 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34741_34989,(0),null);
var circle_34991 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34741_34989,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917),circle_id_34990], null),circle_34991);


var G__34992 = seq__34727_34985;
var G__34993 = chunk__34728_34986;
var G__34994 = count__34729_34987;
var G__34995 = (i__34730_34988 + (1));
seq__34727_34985 = G__34992;
chunk__34728_34986 = G__34993;
count__34729_34987 = G__34994;
i__34730_34988 = G__34995;
continue;
} else {
var temp__5823__auto___34996__$1 = cljs.core.seq(seq__34727_34985);
if(temp__5823__auto___34996__$1){
var seq__34727_34997__$1 = temp__5823__auto___34996__$1;
if(cljs.core.chunked_seq_QMARK_(seq__34727_34997__$1)){
var c__5525__auto___34999 = cljs.core.chunk_first(seq__34727_34997__$1);
var G__35000 = cljs.core.chunk_rest(seq__34727_34997__$1);
var G__35001 = c__5525__auto___34999;
var G__35002 = cljs.core.count(c__5525__auto___34999);
var G__35003 = (0);
seq__34727_34985 = G__35000;
chunk__34728_34986 = G__35001;
count__34729_34987 = G__35002;
i__34730_34988 = G__35003;
continue;
} else {
var vec__34746_35004 = cljs.core.first(seq__34727_34997__$1);
var circle_id_35005 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34746_35004,(0),null);
var circle_35006 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34746_35004,(1),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917),circle_id_35005], null),circle_35006);


var G__35007 = cljs.core.next(seq__34727_34997__$1);
var G__35008 = null;
var G__35009 = (0);
var G__35010 = (0);
seq__34727_34985 = G__35007;
chunk__34728_34986 = G__35008;
count__34729_34987 = G__35009;
i__34730_34988 = G__35010;
continue;
}
} else {
}
}
break;
}


var G__35011 = cljs.core.next(seq__34037_34893__$1);
var G__35012 = null;
var G__35013 = (0);
var G__35014 = (0);
seq__34037_34766 = G__35011;
chunk__34038_34767 = G__35012;
count__34039_34768 = G__35013;
i__34040_34769 = G__35014;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=worlds.helpers.merge.js.map
