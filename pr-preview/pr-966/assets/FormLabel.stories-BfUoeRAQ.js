import{j as r}from"./iframe-Akyif_kJ.js";import{F as l}from"./FormControl-evGbmKSY.js";import{O as s}from"./OutlinedInput-Bjw2rcy7.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-DUWX_8g8.js";import{I as n}from"./Input-D_T9NrZV.js";import{F as p}from"./FormHelperText-BIgkonxE.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-Cqwu2H0L.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-BZWw2CFZ.js";import"./memoTheme-qmxIQ4vo.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-DTT5PF9b.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-DfQMfYJx.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useSlot-Drtt_zIu.js";import"./FieldHelpIcon-BzLwnhw_.js";import"./index-MVgG_W0q.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-3tfi4tUo.js";import"./index-DZvU3Hu2.js";import"./IconButton-B31PN2aj.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BVi2wpTV.js";import"./Tooltip-L3NiaF3l.js";import"./useTheme-CU-m3mq5.js";import"./useControlled-Ckn8xOEF.js";import"./getReactElementRef-pzpRJrnL.js";import"./Portal-DjC2crGS.js";import"./utils-CEepg3ir.js";import"./useSlotProps-J2hObZn_.js";import"./Button-BDDhK6_u.js";import"./FormLabel-C6kLYScR.js";import"./FormHelperText-C2bpraZW.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args: FormLabelProps) => <FormLabel {...args} />,
  args: {
    children: 'This text is a child of FormLabel',
    required: true
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <FormLabel>Default</FormLabel>
      <FormLabel helpTopicId="1234">With Field Help Icon</FormLabel>
      <FormLabel required>Required</FormLabel>
      <FormLabel error>Error</FormLabel>
      {/* A disabled label by itself will throw contrast warning unless used correctly with a disabled input. */}
      <FormControl disabled size="small">
        <FormLabel htmlFor="disabled">Disabled</FormLabel>
        <OutlinedInput id="disabled" sx={visuallyHidden} />
      </FormControl>
    </>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <FormControl required size="small">
      <FormLabel htmlFor="field-1" helpTopicId="1234">
        Example
      </FormLabel>
      <Input id="field-1" defaultValue="default value" />
      <FormHelperText>Helper Text</FormHelperText>
    </FormControl>
}`,...i.parameters?.docs?.source}}};const lr=["_FormLabel","_States","_Controls"];export{i as _Controls,o as _FormLabel,t as _States,lr as __namedExportsOrder,ir as default};
