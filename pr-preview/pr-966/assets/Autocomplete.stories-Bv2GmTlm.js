import{j as t}from"./iframe-Akyif_kJ.js";import{C as e}from"./Autocomplete-D3vlfqM4.js";import{B as i}from"./index-DZvU3Hu2.js";import{P as s}from"./index-Z1r483Fj.js";import{T as a}from"./index-CN_7b8j_.js";import{G as l}from"./index-C9AslKut.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-cp8_RD0d.js";import"./preload-helper-PPVm8Dsz.js";import"./index-wkN_9rPl.js";import"./index-Cp7KzpX0.js";import"./index-zofblyTf.js";import"./index-MVgG_W0q.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-3tfi4tUo.js";import"./memoTheme-qmxIQ4vo.js";import"./styled-BZWw2CFZ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C6kLYScR.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-Cqwu2H0L.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-W4THulFY.js";import"./SelectFocusSourceContext-CNbsO8QP.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useForkRef-DTT5PF9b.js";import"./useSlotProps-J2hObZn_.js";import"./Popover-BWBoi7D4.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DjC2crGS.js";import"./useTheme-CU-m3mq5.js";import"./utils-CEepg3ir.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useTimeout-BtGpDnrK.js";import"./getReactElementRef-pzpRJrnL.js";import"./mergeSlotProps-DmVl7F0Y.js";import"./debounce-Be36O1Ab.js";import"./Modal-BvzS5kuj.js";import"./useEventCallback-DfQMfYJx.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BhA8IW4H.js";import"./Fade-Cn2AzItT.js";import"./Paper-xQE2rAlv.js";import"./List-B55wK5h3.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Ckn8xOEF.js";import"./createSvgIcon-ChsBgcwG.js";import"./OutlinedInput-Bjw2rcy7.js";import"./FormHelperText-C2bpraZW.js";import"./FormControlLabel-puxzIniE.js";import"./Typography-FySsQQB0.js";import"./Switch-B-V6wr3h.js";import"./SwitchBase-CVgg4ph0.js";import"./ButtonBase-Q09GQk8h.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-ogE8CeGu.js";import"./RadioGroup-nA7bEaip.js";import"./FormGroup-C6qQA778.js";import"./Stack-CrsDj4tD.js";import"./styled-DvPHQ18W.js";import"./Box-D7_P3ttj.js";import"./Divider-CDgpM1yM.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CIlXH0WV.js";import"./FormControl-evGbmKSY.js";import"./isMuiElement-DKkcxK9i.js";import"./Grid-DveAs5KW.js";import"./useInfiniteQuery-EEYAwjvD.js";import"./suspense-BqOhJsHv.js";import"./useBaseQuery-Dlhe7lri.js";import"./index-D_4g0L4G.js";import"./index-CLlj2l5N.js";import"./___vite-browser-external_commonjs-proxy-CetQTmsz.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-B7pAc7A6.js";import"./Close-CyRvqq5R.js";import"./usePreviousProps-DKye4x6o.js";import"./Tooltip-L3NiaF3l.js";import"./Chip-xZv5J1gF.js";import"./IconButton-B31PN2aj.js";import"./CircularProgress-BVi2wpTV.js";import"./ListSubheader-BrUZJ3cB.js";import"./Button-BDDhK6_u.js";import"./Container-CGGhhqdu.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
