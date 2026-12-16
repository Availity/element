import{j as r}from"./iframe-DIuMWNsk.js";import{F as l}from"./FormControl-Gvn_uARp.js";import{O as s}from"./OutlinedInput-Ct3s-yyh.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-DEmgoslO.js";import{I as n}from"./Input-6DU2hpMn.js";import{F as p}from"./FormHelperText-gTPIspFz.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-pC6FUnVu.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-D9PmcuQn.js";import"./styled-Cl5tDPc_.js";import"./memoTheme-BQyud-Lb.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-VbJRJuDm.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-C_YGY0Ny.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-CO4LClqx.js";import"./useSlot-CK7B-QrU.js";import"./FieldHelpIcon-BOEWdPYC.js";import"./index-MVgG_W0q.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DxD84p0n.js";import"./index-NCGrCUlk.js";import"./IconButton-BF8RiAiP.js";import"./ButtonBase-C2Z2UXF_.js";import"./useTimeout-DeEsdBaK.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DUUXCTwb.js";import"./Tooltip-Dega6Rjl.js";import"./useTheme-C8HpTMJA.js";import"./useControlled-xfmJL83u.js";import"./getReactElementRef-BAanBZOj.js";import"./Portal-DSmt0nxq.js";import"./utils-CC9yEPcX.js";import"./useSlotProps-ECY4T5nA.js";import"./Button-BNSiTbqS.js";import"./FormLabel-D39We4vg.js";import"./FormHelperText-D7JayVf4.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
