import{j as r}from"./iframe-8FkEcT6I.js";import{F as l}from"./FormControl-BFx8c1QM.js";import{O as s}from"./OutlinedInput-BjGP-Xra.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-Cluurzk7.js";import{I as n}from"./Input-CQQ_CrWV.js";import{F as p}from"./FormHelperText-tGtxneKI.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DpOWKDro.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-BDaoPkeP.js";import"./memoTheme-C2F4pzxA.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-Bknt8_UT.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-DQQJtGv7.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-Ded430Q7.js";import"./useSlot-WMbjaIPL.js";import"./FieldHelpIcon-r-UhFrfv.js";import"./index-MVgG_W0q.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./index-C3D6_HTH.js";import"./IconButton-C1tab3Jl.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Criw4W4c.js";import"./Tooltip-DKN2D2rF.js";import"./useTheme-BVZYpPN7.js";import"./useControlled-B2Pmr-dA.js";import"./getReactElementRef-DgKOj6Ws.js";import"./Portal-GCbVdyyR.js";import"./utils-KwPREdjo.js";import"./useSlotProps-BFl85qxR.js";import"./Button-BJZMwRMs.js";import"./FormLabel-Cwb6t2yW.js";import"./FormHelperText-BeW9yLYe.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
