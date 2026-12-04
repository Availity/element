import{j as t}from"./iframe-DEwNl1IT.js";import{C as e}from"./Autocomplete-CPBscQ6X.js";import{B as i}from"./index-DTc40CnK.js";import{P as s}from"./index-QTVHpDTl.js";import{T as a}from"./index-Cbw5ZG8W.js";import{G as l}from"./index-AiP6uNAS.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-DjqzegsI.js";import"./preload-helper-PPVm8Dsz.js";import"./index-II6lGwyN.js";import"./index-quWjb0qH.js";import"./index-hKJYi9i0.js";import"./index-MVgG_W0q.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./memoTheme-C6aXkHSj.js";import"./styled-DdHYw6NL.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C45lTTAU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-M5_Rt5a-.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CygdYZME.js";import"./SelectFocusSourceContext-BPAMHTrr.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useForkRef-a_yXsRRH.js";import"./useSlotProps-BhFa_Mle.js";import"./Popover-B2QNnhfQ.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-1f_d1lX5.js";import"./useTheme-CeJBKDgs.js";import"./utils-DNZV8bY7.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useTimeout-Bqzidk-z.js";import"./getReactElementRef-CWyjPX9r.js";import"./mergeSlotProps-Cp_hEXnt.js";import"./debounce-Be36O1Ab.js";import"./Modal-B5Ho5yv3.js";import"./useEventCallback-D7_boqTZ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./Paper-BocgvzFt.js";import"./List-BnXEh5U5.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Cb-TnRBP.js";import"./createSvgIcon--xgfodYY.js";import"./OutlinedInput-xh7SGWO0.js";import"./FormHelperText-KGtu49wu.js";import"./FormControlLabel-DzJdfFif.js";import"./Typography-CyI4pVrr.js";import"./Switch-DK0mbo1d.js";import"./SwitchBase-CtwR39a7.js";import"./ButtonBase-QS9N4iZe.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-DI3GyzGD.js";import"./RadioGroup-CzcE3jJL.js";import"./FormGroup-Cytd0jkc.js";import"./Stack-BdH_g2KO.js";import"./styled-CvUbM0bz.js";import"./Box-DQU2eVjh.js";import"./Divider-DcUUqedo.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CDl9wuss.js";import"./FormControl-Cqejuh5Y.js";import"./isMuiElement-DQNYUH2B.js";import"./Grid-CNNmiLPu.js";import"./useInfiniteQuery-B10tFZkF.js";import"./suspense-Q4md8sKC.js";import"./useBaseQuery-DJXJukmg.js";import"./index-DiJrXzbI.js";import"./index-D8wyTVxl.js";import"./___vite-browser-external_commonjs-proxy-B7E2piVq.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-DsNs6Okt.js";import"./Close-DYa2SG8U.js";import"./usePreviousProps-DMWLqZtr.js";import"./Tooltip-BeL3erH5.js";import"./Chip-B4cfShyt.js";import"./IconButton-RkphIPYI.js";import"./CircularProgress-De-WjXIH.js";import"./ListSubheader-CugAJNE9.js";import"./Button-CMbTLkUB.js";import"./Container-CH-DVXBq.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
