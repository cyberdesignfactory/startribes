goog.provide('portfolio.reagent_18');
portfolio.reagent_18._STAR_decorator_STAR_ = null;
portfolio.reagent_18.set_decorator_BANG_ = (function portfolio$reagent_18$set_decorator_BANG_(decorator){
return (portfolio.reagent_18._STAR_decorator_STAR_ = decorator);
});
portfolio.reagent_18.get_root = (function portfolio$reagent_18$get_root(el){
if(cljs.core.truth_(el.reactRoot)){
} else {
(el.reactRoot = reagent.dom.client.create_root.cljs$core$IFn$_invoke$arity$1(el));
}

return el.reactRoot;
});
portfolio.reagent_18.component_impl = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.adapter","render-component","portfolio.adapter/render-component",-433053335,null),(function (p__33179,el){
var map__33180 = p__33179;
var map__33180__$1 = cljs.core.__destructure_map(map__33180);
var component = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33180__$1,new cljs.core.Keyword(null,"component","component",1555936782));
if((!((el == null)))){
} else {
throw (new Error(["Assert failed: ","Asked to render Reagent component without an element","\n","(some? el)"].join('')));
}

var temp__5823__auto___33197 = (function (){var G__33184 = el;
if((G__33184 == null)){
return null;
} else {
return G__33184.unmount;
}
})();
if(cljs.core.truth_(temp__5823__auto___33197)){
var f_33198 = temp__5823__auto___33197;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("react18",el.unmountLib)){
} else {
(f_33198.cljs$core$IFn$_invoke$arity$0 ? f_33198.cljs$core$IFn$_invoke$arity$0() : f_33198.call(null, ));
}
} else {
}

var root = portfolio.reagent_18.get_root(el);
var decorator = (function (){var or__5002__auto__ = portfolio.reagent_18._STAR_decorator_STAR_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.identity;
}
})();
(el.unmount = (function (){
root.unmount();

(el.reactRoot = null);

(el.innerHTML = "");

return (el.unmount = null);
}));

(el.unmountLib = "react18");

return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(root,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [decorator,((cljs.core.fn_QMARK_(component))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [component], null):component)], null));
})], null);
portfolio.reagent_18.create_scene = (function portfolio$reagent_18$create_scene(scene){
return portfolio.adapter.prepare_scene(scene,portfolio.reagent_18.component_impl);
});
portfolio.data.register_scene_renderer_BANG_((function (x){
var temp__5823__auto__ = ((reagent.impl.template.valid_tag_QMARK_(x))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"component","component",1555936782),x], null):((reagent.impl.template.valid_tag_QMARK_(new cljs.core.Keyword(null,"component","component",1555936782).cljs$core$IFn$_invoke$arity$1(x)))?x:null));
if(cljs.core.truth_(temp__5823__auto__)){
var scene = temp__5823__auto__;
return portfolio.reagent_18.create_scene(scene);
} else {
return null;
}
}));

//# sourceMappingURL=portfolio.reagent_18.js.map
