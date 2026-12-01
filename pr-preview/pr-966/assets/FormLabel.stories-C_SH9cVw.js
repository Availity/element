import{j as r}from"./iframe-CgWeiHbC.js";import{F as l}from"./FormControl-CU7F1MK2.js";import{O as s}from"./OutlinedInput-Bcai2vME.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-B4yzyZBW.js";import{I as n}from"./Input-CWgkG22z.js";import{F as p}from"./FormHelperText-veKHTGTx.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DTNbrzfK.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-DmfqcmCP.js";import"./memoTheme-BtMtmLbU.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-Dvphpy-p.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-C0nkACXQ.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useSlot-CfnrwJ4U.js";import"./FieldHelpIcon-i3EbsbXr.js";import"./index-MVgG_W0q.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-ZWAP-fM8.js";import"./index-DdrKUElO.js";import"./IconButton-_fxSwIqW.js";import"./ButtonBase-wisSss3G.js";import"./useTimeout-BFEmfHkj.js";import"./TransitionGroupContext-rbrUiv46.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BmnuVq1G.js";import"./Tooltip-CbJ6Du2u.js";import"./useTheme-X5UaMtsQ.js";import"./useControlled-CZMR7u1a.js";import"./getReactElementRef-D5o7pnjc.js";import"./Portal-BjozSVMb.js";import"./utils-Cv1TDHU1.js";import"./useSlotProps-6fSc2y7s.js";import"./Button-D0Ms8rr7.js";import"./FormLabel-C4n7HVZE.js";import"./FormHelperText-pNG7de0r.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
