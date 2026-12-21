import{j as e}from"./iframe-SJQ6Y9Dh.js";import{T as a}from"./index-D7XTPNLn.js";import{T as o}from"./TreeView-BeHe0Koh.js";import{T as r}from"./TreeItem-DZc5OADS.js";import"./preload-helper-PPVm8Dsz.js";import"./Typography-BxRv51-4.js";import"./memoTheme-CoBKQtLZ.js";import"./styled-B0GV7rzD.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./EventManager-5Xzq44Ab.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./createSvgIcon-DpK9xm01.js";import"./Checkbox-ByagMHGd.js";import"./SwitchBase-D8SgHbG6.js";import"./useFormControl-DT4WKKua.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useForkRef-Ddmm4oue.js";import"./useControlled-Dkd2B2B9.js";import"./ButtonBase-CQDtJEfj.js";import"./useTimeout-CZ4mTec5.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useEventCallback-B3NVY_QE.js";import"./isFocusVisible-B8k4qzLc.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./CircularProgress-D_I6sBxJ.js";import"./Collapse-BgXez_k4.js";import"./useTheme-B4s9SW2M.js";import"./utils-g4Wolpao.js";const G={title:"Components/TreeView/TreeView",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"The `TreeView` component receives its items as JSX Children. This makes it\na good option for hardcoded items."}}}},m=e.jsxs(e.Fragment,{children:[e.jsxs(r,{itemId:"tree-1",label:"Tree 1",children:[e.jsx(r,{itemId:"sub-tree-1.1",label:"Sub Tree 1.1"}),e.jsx(r,{itemId:"sub-tree-1.2",label:"Sub Tree 1.2"}),e.jsx(r,{itemId:"sub-tree-1.3",label:"Sub Tree 1.3"})]}),e.jsxs(r,{itemId:"tree-2",label:"Tree 2",children:[e.jsx(r,{itemId:"sub-tree-2.1",label:"Sub Tree 2.1"}),e.jsx(r,{itemId:"sub-tree-2.2",label:"Sub Tree 2.2"})]}),e.jsx(r,{itemId:"tree-3",label:"Tree 3",children:e.jsx(r,{itemId:"sub-tree-3.1",label:"Sub Tree 3.1"})}),e.jsx(r,{itemId:"tree-4",label:"Tree 4",children:e.jsx(r,{itemId:"sub-tree-4.1",label:"Sub Tree 4.1"})})]}),t={render:s=>e.jsxs(e.Fragment,{children:[e.jsx(a,{variant:"h1",children:"Tree View",id:"tree-view"}),e.jsx(o,{...s})]}),args:{children:m,"aria-labelledby":"tree-view"}},i={render:s=>e.jsxs(e.Fragment,{children:[e.jsx(a,{variant:"h1",children:"Selectable Tree View",id:"tree-view-selectable"}),e.jsx(o,{checkboxSelection:!0,...s})]}),args:{children:m,"aria-labelledby":"tree-view-selectable"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: TreeViewProps) => <>
      <Typography variant="h1" children="Tree View" id="tree-view" />
      <TreeView {...args} />
    </>,
  args: {
    children: items,
    'aria-labelledby': 'tree-view'
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: TreeViewProps) => <>
      <Typography variant="h1" children="Selectable Tree View" id="tree-view-selectable" />
      <TreeView checkboxSelection {...args} />
    </>,
  args: {
    children: items,
    'aria-labelledby': 'tree-view-selectable'
  }
}`,...i.parameters?.docs?.source}}};const H=["_TreeView","_TreeViewCheckbox"];export{t as _TreeView,i as _TreeViewCheckbox,H as __namedExportsOrder,G as default};
