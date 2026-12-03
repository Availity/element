import{j as e}from"./iframe-CrcGLVvk.js";import{T as a}from"./index-C2aqIxrC.js";import{T as o}from"./TreeView-BC2bkieN.js";import{T as r}from"./TreeItem-CoMW94YM.js";import"./preload-helper-PPVm8Dsz.js";import"./Typography-CunPPS84.js";import"./memoTheme-B7DToaOQ.js";import"./styled-CAv6Cwvf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./EventManager-DDpDxARf.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./createSvgIcon-BxrC3rSt.js";import"./Checkbox-DJKNUCne.js";import"./SwitchBase-Cjn8Lo81.js";import"./useFormControl-Co_2tVHi.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useForkRef-BK-zK7i-.js";import"./useControlled-D92KEtLh.js";import"./ButtonBase-D4z_Oc5J.js";import"./useTimeout-CFB_-B2l.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useEventCallback-BZJsM_5Q.js";import"./isFocusVisible-B8k4qzLc.js";import"./mergeSlotProps-0nXrt5Qa.js";import"./CircularProgress-D0l-C9lG.js";import"./Collapse-Bzz_CPfm.js";import"./useTheme-CpHUuxFr.js";import"./utils-D1FK6Wct.js";const G={title:"Components/TreeView/TreeView",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"The `TreeView` component receives its items as JSX Children. This makes it\na good option for hardcoded items."}}}},m=e.jsxs(e.Fragment,{children:[e.jsxs(r,{itemId:"tree-1",label:"Tree 1",children:[e.jsx(r,{itemId:"sub-tree-1.1",label:"Sub Tree 1.1"}),e.jsx(r,{itemId:"sub-tree-1.2",label:"Sub Tree 1.2"}),e.jsx(r,{itemId:"sub-tree-1.3",label:"Sub Tree 1.3"})]}),e.jsxs(r,{itemId:"tree-2",label:"Tree 2",children:[e.jsx(r,{itemId:"sub-tree-2.1",label:"Sub Tree 2.1"}),e.jsx(r,{itemId:"sub-tree-2.2",label:"Sub Tree 2.2"})]}),e.jsx(r,{itemId:"tree-3",label:"Tree 3",children:e.jsx(r,{itemId:"sub-tree-3.1",label:"Sub Tree 3.1"})}),e.jsx(r,{itemId:"tree-4",label:"Tree 4",children:e.jsx(r,{itemId:"sub-tree-4.1",label:"Sub Tree 4.1"})})]}),t={render:s=>e.jsxs(e.Fragment,{children:[e.jsx(a,{variant:"h1",children:"Tree View",id:"tree-view"}),e.jsx(o,{...s})]}),args:{children:m,"aria-labelledby":"tree-view"}},i={render:s=>e.jsxs(e.Fragment,{children:[e.jsx(a,{variant:"h1",children:"Selectable Tree View",id:"tree-view-selectable"}),e.jsx(o,{checkboxSelection:!0,...s})]}),args:{children:m,"aria-labelledby":"tree-view-selectable"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
