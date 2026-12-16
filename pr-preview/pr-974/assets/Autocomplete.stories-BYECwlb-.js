import{j as t}from"./iframe-Dh-fWUF0.js";import{C as e}from"./Autocomplete-v5Hp8H_h.js";import{B as i}from"./index-BrccoWah.js";import{P as s}from"./index-Bl1qstA-.js";import{T as a}from"./index-BQyDrAgu.js";import{G as l}from"./index-TOGz-bBL.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-BnT0R3Fx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-WM-O1QNy.js";import"./index-9fWfUZcK.js";import"./index-DQhyS6Hi.js";import"./index-MVgG_W0q.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./memoTheme-DgWccMyk.js";import"./styled-9B1cU4XM.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DRZXfwSY.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DrSymo2o.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CS4KuzwQ.js";import"./SelectFocusSourceContext-YWY6rCG-.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useForkRef-D9qWmPFT.js";import"./useSlotProps-BBxvGbmM.js";import"./Popover-D1wS_O0H.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-Bsmgd8p8.js";import"./useTheme-BGx6lwNS.js";import"./utils-Dqt_a_8a.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useTimeout-DF4ULUML.js";import"./getReactElementRef-DcjYD0D8.js";import"./mergeSlotProps-DSChS5Cf.js";import"./debounce-Be36O1Ab.js";import"./Modal-6MisMrV-.js";import"./useEventCallback-DY14pRI-.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./Paper-Dbew9Luy.js";import"./List-CUpbkGSB.js";import"./utils-DoM3o7-Q.js";import"./useControlled-B-RQaxia.js";import"./createSvgIcon-B_BC655n.js";import"./OutlinedInput-DSFziOJ4.js";import"./FormHelperText-BR2fJJAV.js";import"./FormControlLabel-DwsfVjFd.js";import"./Typography-6GhpU__1.js";import"./Switch-BTeognSJ.js";import"./SwitchBase-DX7BnGFx.js";import"./ButtonBase-B0jv5Pta.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BCaNSY_6.js";import"./RadioGroup-BzZk8Kc3.js";import"./FormGroup-BOyg3uxs.js";import"./Stack-ho7kIQCq.js";import"./styled-Cx3W2MIp.js";import"./Box-ftCmHUD3.js";import"./Divider-CLY1TkCl.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BVlfPjHx.js";import"./FormControl-XrQuSnhM.js";import"./isMuiElement-CyTE-oyx.js";import"./Grid-CzYK_i4-.js";import"./useInfiniteQuery-Bc25vp0Z.js";import"./suspense-F1sdf638.js";import"./useBaseQuery-BvdyHSMw.js";import"./index-L__zs6PH.js";import"./index-B6UHy8FL.js";import"./___vite-browser-external_commonjs-proxy-BB1WJuxE.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-DwH8NmMX.js";import"./Close-dnXVB0qR.js";import"./usePreviousProps-CE8LrejD.js";import"./Tooltip-3GV-OqDu.js";import"./Chip-CDIiYAch.js";import"./IconButton-C7r_oq2w.js";import"./CircularProgress-FmV9bqU3.js";import"./ListSubheader-CbMgmRjw.js";import"./Button-DueTLnw-.js";import"./Container-FznuqRp4.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
