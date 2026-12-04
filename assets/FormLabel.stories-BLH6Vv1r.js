import{j as r}from"./iframe-DEwNl1IT.js";import{F as l}from"./FormControl-Cqejuh5Y.js";import{O as s}from"./OutlinedInput-xh7SGWO0.js";import{v as a}from"./visuallyHidden-Dan1xhjv.js";import{F as e}from"./FormLabel-BUgIPNxl.js";import{I as n}from"./Input-BtGt5b2K.js";import{F as p}from"./FormHelperText-Lmm_l_AV.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-M5_Rt5a-.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-DdHYw6NL.js";import"./memoTheme-C6aXkHSj.js";import"./formControlState-Dq1zat_P.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useForkRef-a_yXsRRH.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./useEventCallback-D7_boqTZ.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-GV2bM70s.js";import"./useSlot-XIS2BuMi.js";import"./FieldHelpIcon-BP6sLBay.js";import"./index-MVgG_W0q.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./index-DTc40CnK.js";import"./IconButton-RkphIPYI.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./useTheme-CeJBKDgs.js";import"./useControlled-Cb-TnRBP.js";import"./getReactElementRef-CWyjPX9r.js";import"./Portal-1f_d1lX5.js";import"./utils-DNZV8bY7.js";import"./useSlotProps-BhFa_Mle.js";import"./Button-CMbTLkUB.js";import"./FormLabel-C45lTTAU.js";import"./FormHelperText-KGtu49wu.js";const ir={title:"Form Components/Uncontrolled FormUtils/FormLabel",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Label component for use with individual inputs, form controls,  and form groups. For labels to use with `checkbox`/`radio` see `FormControlLabel`."}}}},o={render:m=>r.jsx(e,{...m}),args:{children:"This text is a child of FormLabel",required:!0}},t={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(e,{children:"Default"}),r.jsx(e,{helpTopicId:"1234",children:"With Field Help Icon"}),r.jsx(e,{required:!0,children:"Required"}),r.jsx(e,{error:!0,children:"Error"}),r.jsxs(l,{disabled:!0,size:"small",children:[r.jsx(e,{htmlFor:"disabled",children:"Disabled"}),r.jsx(s,{id:"disabled",sx:a})]})]})},i={render:()=>r.jsxs(l,{required:!0,size:"small",children:[r.jsx(e,{htmlFor:"field-1",helpTopicId:"1234",children:"Example"}),r.jsx(n,{id:"field-1",defaultValue:"default value"}),r.jsx(p,{children:"Helper Text"})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
