goog.provide('reagent.dom');
var module$node_modules$react_dom$index=shadow.js.require("module$node_modules$react_dom$index", {});
if((typeof reagent !== 'undefined') && (typeof reagent.dom !== 'undefined') && (typeof reagent.dom.roots !== 'undefined')){
} else {
reagent.dom.roots = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
reagent.dom.unmount_comp = (function reagent$dom$unmount_comp(container){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(reagent.dom.roots,cljs.core.dissoc,container);

return module$node_modules$react_dom$index.unmountComponentAtNode(container);
});
reagent.dom.render_comp = (function reagent$dom$render_comp(comp,container,callback){
var _STAR_always_update_STAR__orig_val__32877 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__32878 = true;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__32878);

try{return module$node_modules$react_dom$index.render((comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null, )),container,(function (){
var _STAR_always_update_STAR__orig_val__32879 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__32880 = false;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__32880);

try{cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(reagent.dom.roots,cljs.core.assoc,container,comp);

reagent.impl.batching.flush_after_render();

if((!((callback == null)))){
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null, ));
} else {
return null;
}
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__32879);
}}));
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__32877);
}});
reagent.dom.re_render_component = (function reagent$dom$re_render_component(comp,container){
return reagent.dom.render_comp(comp,container,null);
});
/**
 * Render a Reagent component into the DOM. The first argument may be
 *   either a vector (using Reagent's Hiccup syntax), or a React element.
 *   The second argument should be a DOM node.
 * 
 *   Optionally takes a callback that is called when the component is in place.
 * 
 *   Returns the mounted component instance.
 */
reagent.dom.render = (function reagent$dom$render(var_args){
var G__32885 = arguments.length;
switch (G__32885) {
case 2:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(reagent.dom.render.cljs$core$IFn$_invoke$arity$2 = (function (comp,container){
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3(comp,container,reagent.impl.template.default_compiler);
}));

(reagent.dom.render.cljs$core$IFn$_invoke$arity$3 = (function (comp,container,callback_or_compiler){
reagent.ratom.flush_BANG_();

var vec__32886 = ((cljs.core.fn_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [reagent.impl.template.default_compiler,callback_or_compiler], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [callback_or_compiler,new cljs.core.Keyword(null,"callback","callback",-705136228).cljs$core$IFn$_invoke$arity$1(callback_or_compiler)], null));
var compiler = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32886,(0),null);
var callback = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32886,(1),null);
var f = (function (){
return reagent.impl.protocols.as_element(compiler,((cljs.core.fn_QMARK_(comp))?(comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null, )):comp));
});
return reagent.dom.render_comp(f,container,callback);
}));

(reagent.dom.render.cljs$lang$maxFixedArity = 3);

/**
 * Remove a component from the given DOM node.
 */
reagent.dom.unmount_component_at_node = (function reagent$dom$unmount_component_at_node(container){
return reagent.dom.unmount_comp(container);
});
/**
 * Returns the root DOM node of a mounted component.
 */
reagent.dom.dom_node = (function reagent$dom$dom_node(this$){
return module$node_modules$react_dom$index.findDOMNode(this$);
});
/**
 * Force re-rendering of all mounted Reagent components. This is
 *   probably only useful in a development environment, when you want to
 *   update components in response to some dynamic changes to code.
 * 
 *   Note that force-update-all may not update root components. This
 *   happens if a component 'foo' is mounted with `(render [foo])` (since
 *   functions are passed by value, and not by reference, in
 *   ClojureScript). To get around this you'll have to introduce a layer
 *   of indirection, for example by using `(render [#'foo])` instead.
 */
reagent.dom.force_update_all = (function reagent$dom$force_update_all(){
reagent.ratom.flush_BANG_();

var seq__32889_32922 = cljs.core.seq(cljs.core.deref(reagent.dom.roots));
var chunk__32890_32923 = null;
var count__32891_32924 = (0);
var i__32892_32925 = (0);
while(true){
if((i__32892_32925 < count__32891_32924)){
var vec__32903_32927 = chunk__32890_32923.cljs$core$IIndexed$_nth$arity$2(null, i__32892_32925);
var container_32928 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32903_32927,(0),null);
var comp_32929 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32903_32927,(1),null);
reagent.dom.re_render_component(comp_32929,container_32928);


var G__32930 = seq__32889_32922;
var G__32931 = chunk__32890_32923;
var G__32932 = count__32891_32924;
var G__32933 = (i__32892_32925 + (1));
seq__32889_32922 = G__32930;
chunk__32890_32923 = G__32931;
count__32891_32924 = G__32932;
i__32892_32925 = G__32933;
continue;
} else {
var temp__5823__auto___32935 = cljs.core.seq(seq__32889_32922);
if(temp__5823__auto___32935){
var seq__32889_32937__$1 = temp__5823__auto___32935;
if(cljs.core.chunked_seq_QMARK_(seq__32889_32937__$1)){
var c__5525__auto___32942 = cljs.core.chunk_first(seq__32889_32937__$1);
var G__32944 = cljs.core.chunk_rest(seq__32889_32937__$1);
var G__32945 = c__5525__auto___32942;
var G__32946 = cljs.core.count(c__5525__auto___32942);
var G__32947 = (0);
seq__32889_32922 = G__32944;
chunk__32890_32923 = G__32945;
count__32891_32924 = G__32946;
i__32892_32925 = G__32947;
continue;
} else {
var vec__32907_32948 = cljs.core.first(seq__32889_32937__$1);
var container_32949 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32907_32948,(0),null);
var comp_32950 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32907_32948,(1),null);
reagent.dom.re_render_component(comp_32950,container_32949);


var G__32952 = cljs.core.next(seq__32889_32937__$1);
var G__32953 = null;
var G__32954 = (0);
var G__32955 = (0);
seq__32889_32922 = G__32952;
chunk__32890_32923 = G__32953;
count__32891_32924 = G__32954;
i__32892_32925 = G__32955;
continue;
}
} else {
}
}
break;
}

return reagent.impl.batching.flush_after_render();
});

//# sourceMappingURL=reagent.dom.js.map
