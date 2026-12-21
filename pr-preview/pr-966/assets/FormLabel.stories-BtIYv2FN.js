import{j as r}from"./iframe-SJQ6Y9Dh.js";import{F as l}from"./FormControl-DxIytvxs.js";import{O as s}from"./OutlinedInput-BUfsVBBF.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-DwzyNgpU.js";import{I as n}from"./Input-DrmO_fqJ.js";import{F as p}from"./FormHelperText-SO-eYNFE.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DT4WKKua.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DYehtzUv.js";import"./styled-B0GV7rzD.js";import"./memoTheme-CoBKQtLZ.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-Ddmm4oue.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-B3NVY_QE.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useSlot-BlnQAdvn.js";import"./FieldHelpIcon-Br0H-Y6j.js";import"./index-MVgG_W0q.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./index-BGTSn0nv.js";import"./IconButton-XDYe2lcj.js";import"./ButtonBase-CQDtJEfj.js";import"./useTimeout-CZ4mTec5.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D_I6sBxJ.js";import"./Tooltip-aVg46L90.js";import"./useTheme-B4s9SW2M.js";import"./useControlled-Dkd2B2B9.js";import"./getReactElementRef-BailgHSH.js";import"./Portal-B2qG-P6_.js";import"./utils-g4Wolpao.js";import"./useSlotProps-BkJxzfK_.js";import"./Button-BoJOtpds.js";import"./FormLabel-LJrknFwU.js";import"./FormHelperText-BQcTCbig.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
